-- Close active loans whose recorded principal has reached zero and only have
-- a sub-UGX-1 rounding remainder. Keep all repayment transactions and history.
WITH candidates AS (
  SELECT l.id
  FROM loans l
  WHERE l.status IN ('active','overdue')
    AND l.balance >= 0 AND l.balance <= 1
    AND COALESCE((
      SELECT SUM(GREATEST(0,s.principal-COALESCE(s.principal_paid,0)))
      FROM loan_repayment_schedule s WHERE s.loan_id=l.id
    ),0) <= 0.01
    AND COALESCE((
      SELECT SUM(GREATEST(0,s.interest-COALESCE(s.interest_paid,0)))
      FROM loan_repayment_schedule s WHERE s.loan_id=l.id
    ),0) <= 1
    AND COALESCE((
      SELECT SUM(GREATEST(0,c.amount-COALESCE(c.paid_amount,0)))
      FROM loan_charges c
      WHERE c.loan_id=l.id AND c.status IN ('outstanding','partial') AND c.charge_type<>'Processing fee'
    ),0) <= 0.01
), closed AS (
  UPDATE loans l SET balance=0,status='completed'
  FROM candidates c WHERE l.id=c.id
  RETURNING l.id
)
UPDATE loan_repayment_schedule s
SET interest_paid=s.interest,
    principal_paid=s.principal,
    paid_amount=s.total_due,
    status='paid',
    paid_at=COALESCE(s.paid_at,NOW())
FROM closed c
WHERE s.loan_id=c.id AND s.status<>'paid';

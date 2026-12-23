-- Keep one late penalty per missed monthly period for each installment.
DROP INDEX IF EXISTS idx_loan_charges_installment_penalty;

CREATE UNIQUE INDEX IF NOT EXISTS idx_loan_charges_monthly_penalty
  ON loan_charges (loan_id, schedule_id, penalty_period, charge_type)
  WHERE charge_type = 'Late payment penalty'
    AND schedule_id IS NOT NULL
    AND penalty_period IS NOT NULL;

-- Preserve legacy penalties as the first missed period for their installment.
UPDATE loan_charges c
SET penalty_period = s.due_date
FROM loan_repayment_schedule s
WHERE c.schedule_id = s.id
  AND c.charge_type = 'Late payment penalty'
  AND c.penalty_period IS NULL;

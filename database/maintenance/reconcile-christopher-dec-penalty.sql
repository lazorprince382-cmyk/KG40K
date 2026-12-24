DO $reconcile_christopher_dec_penalty$
DECLARE
  v_loan_id BIGINT;
  v_schedule_id BIGINT;
  v_marker TEXT := 'christopher-december-reducing-principal-penalty-20261224';
BEGIN
  IF EXISTS (SELECT 1 FROM settings WHERE key=v_marker) THEN
    RETURN;
  END IF;

  SELECT id INTO v_loan_id FROM loans
  WHERE reference='LN-CHRIS-7M-20261004' FOR UPDATE;
  IF v_loan_id IS NULL THEN
    RAISE EXCEPTION 'Christopher loan was not found; no penalty was added';
  END IF;
  SELECT id INTO v_schedule_id FROM loan_repayment_schedule
  WHERE loan_id=v_loan_id AND installment_number=1 FOR UPDATE;
  IF v_schedule_id IS NULL THEN
    RAISE EXCEPTION 'Christopher repayment schedule was not found; no penalty was added';
  END IF;
  IF (SELECT COUNT(*) FROM transactions
      WHERE loan_id=v_loan_id AND type='Loan repayment' AND status='completed'
        AND ((created_at AT TIME ZONE 'Africa/Kampala')::date=DATE '2026-11-30' AND amount=2000000
          OR (created_at AT TIME ZONE 'Africa/Kampala')::date=DATE '2026-12-05' AND amount=1000000))<>2 THEN
    RAISE EXCEPTION 'Christopher two reported repayments are not both present; no penalty was added';
  END IF;
  IF ABS((SELECT balance FROM loans WHERE id=v_loan_id)-4490000)>0.01 THEN
    RAISE EXCEPTION 'Christopher principal balance is not UGX 4,490,000; refusing to apply the Dec 8 penalty';
  END IF;

  INSERT INTO loan_charges
    (loan_id,charge_type,amount,paid_amount,status,reason,schedule_id,penalty_period,assessed_at)
  VALUES (v_loan_id,'Late payment penalty',224500,0,'outstanding',
    '5% monthly penalty on UGX 4,490,000 overdue principal remaining after the Dec 5 repayment',
    v_schedule_id,DATE '2026-12-07','2026-12-08 12:00:00+03')
  ON CONFLICT (loan_id,schedule_id,penalty_period,charge_type)
    WHERE charge_type='Late payment penalty' AND schedule_id IS NOT NULL AND penalty_period IS NOT NULL
    DO UPDATE SET amount=EXCLUDED.amount,paid_amount=0,status='outstanding',reason=EXCLUDED.reason,
      assessed_at=EXCLUDED.assessed_at;

  INSERT INTO settings(key,value) VALUES
    (v_marker,'Added Dec 8 2026 penalty: 5% of remaining principal UGX 4,490,000')
    ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=NOW();
END
$reconcile_christopher_dec_penalty$;

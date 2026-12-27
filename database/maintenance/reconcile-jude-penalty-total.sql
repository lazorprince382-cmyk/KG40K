DO $reconcile_jude_penalty_total$
DECLARE
  v_loan_id BIGINT;
  v_final_schedule_id BIGINT;
  v_marker TEXT := 'jude-penalty-total-1759958-20261227';
  v_principal NUMERIC(18,2);
BEGIN
  IF EXISTS (SELECT 1 FROM settings WHERE key=v_marker) THEN
    RETURN;
  END IF;

  SELECT id INTO v_loan_id
  FROM loans
  WHERE reference='LN-JUDE-15M-20260413'
  FOR UPDATE;
  IF v_loan_id IS NULL THEN
    RAISE EXCEPTION 'Jude loan LN-JUDE-15M-20260413 was not found';
  END IF;

  IF (SELECT COUNT(*) FROM loan_repayment_schedule
      WHERE loan_id=v_loan_id AND installment_number BETWEEN 1 AND 5)<>5 THEN
    RAISE EXCEPTION 'Jude loan does not have the expected five installments';
  END IF;
  IF EXISTS (SELECT 1 FROM loan_charges
      WHERE loan_id=v_loan_id AND charge_type='Late payment penalty' AND paid_amount>0) THEN
    RAISE EXCEPTION 'Jude has a paid penalty entry; refusing to replace penalty history';
  END IF;
  SELECT ROUND(SUM(GREATEST(principal-COALESCE(principal_paid,0)-COALESCE(principal_waived,0),0)),2)
  INTO v_principal
  FROM loan_repayment_schedule
  WHERE loan_id=v_loan_id AND installment_number BETWEEN 3 AND 5;
  IF v_principal<>8799798.04 THEN
    RAISE EXCEPTION 'Jude remaining principal differs from expected UGX 8,799,798.04: %',v_principal;
  END IF;

  SELECT id INTO v_final_schedule_id FROM loan_repayment_schedule
  WHERE loan_id=v_loan_id AND installment_number=5;

  DELETE FROM loan_charges
  WHERE loan_id=v_loan_id AND charge_type='Late payment penalty';

  -- July, August and September: retain 5% penalties on the principal still
  -- unpaid in each missed installment. Whole-UGX amounts sum to UGX 439,989.
  INSERT INTO loan_charges
    (loan_id,charge_type,amount,paid_amount,status,reason,schedule_id,penalty_period,assessed_at)
  SELECT v_loan_id,'Late payment penalty',missed.amount,0,'outstanding',
    'Missed installment penalty: 5% on unpaid principal for installment #'||missed.installment_number,
    s.id,missed.due_date,(missed.due_date+1)::timestamp AT TIME ZONE 'Africa/Kampala'
  FROM (VALUES
    (3,DATE '2026-07-13',143768.00::numeric),
    (4,DATE '2026-08-13',146644.00::numeric),
    (5,DATE '2026-09-13',149577.00::numeric)
  ) AS missed(installment_number,due_date,amount)
  JOIN loan_repayment_schedule s
    ON s.loan_id=v_loan_id AND s.installment_number=missed.installment_number;

  -- After maturity, add one full-principal monthly cycle for October,
  -- November and December. The approved whole-UGX monthly total is 1,319,969.
  INSERT INTO loan_charges
    (loan_id,charge_type,amount,paid_amount,status,reason,schedule_id,penalty_period,assessed_at)
  SELECT v_loan_id,'Late payment penalty',cycle.amount,0,'outstanding',
    'Post-maturity monthly penalty: 5% of whole remaining principal UGX 8,799,798.04',
    v_final_schedule_id,cycle.penalty_period,
    (cycle.penalty_period+1)::timestamp AT TIME ZONE 'Africa/Kampala'
  FROM (VALUES
    (DATE '2026-10-13',439989.67::numeric),
    (DATE '2026-11-13',439989.67::numeric),
    (DATE '2026-12-13',439989.66::numeric)
  ) AS cycle(penalty_period,amount);

  INSERT INTO settings(key,value)
  VALUES (v_marker,'Jude penalties corrected: UGX 439,989 for missed July-September installments plus UGX 1,319,969 for October-December post-maturity cycles; total UGX 1,759,958.')
  ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=NOW();
END
$reconcile_jude_penalty_total$;

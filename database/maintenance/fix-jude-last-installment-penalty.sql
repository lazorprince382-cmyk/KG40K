DO $fix_jude_last_installment_penalty$
DECLARE
  v_loan_id BIGINT;
  v_schedule_id BIGINT;
  v_period DATE;
  v_marker TEXT := 'jude-installment-5-penalty-149577';
  v_updated INTEGER;
BEGIN
  IF EXISTS (SELECT 1 FROM settings WHERE key=v_marker) THEN RETURN; END IF;
  SELECT l.id,s.id,s.due_date INTO v_loan_id,v_schedule_id,v_period
  FROM loans l JOIN loan_repayment_schedule s ON s.loan_id=l.id
  WHERE l.reference='LN-JUDE-15M-20260413' AND s.installment_number=5
  FOR UPDATE OF l,s;
  IF v_loan_id IS NULL THEN RAISE EXCEPTION 'Jude fifth installment not found'; END IF;

  UPDATE loan_charges SET amount=149577.00,reason='Missed installment penalty: 5% on unpaid principal for installment #5',
    status=CASE WHEN paid_amount>=149577.00 THEN 'settled' ELSE 'outstanding' END
  WHERE loan_id=v_loan_id AND schedule_id=v_schedule_id AND charge_type='Late payment penalty'
    AND penalty_period=v_period AND reason NOT LIKE 'Post-maturity%';
  GET DIAGNOSTICS v_updated=ROW_COUNT;
  IF v_updated<>1 THEN RAISE EXCEPTION 'Expected one existing installment-5 penalty; found %',v_updated; END IF;

  INSERT INTO settings(key,value) VALUES(v_marker,'Jude installment 5 missed-payment penalty set to UGX 149,577.')
  ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=NOW();
END
$fix_jude_last_installment_penalty$;

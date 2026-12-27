DO $reconcile_jude$
DECLARE
  v_loan_id BIGINT;
  v_first_id BIGINT;
  v_second_id BIGINT;
  v_maturity_schedule_id BIGINT;
  v_monthly_penalty NUMERIC(14,2);
  v_marker TEXT := 'jude-overpayments-and-post-maturity-penalty-20261227';
  v_today DATE := (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date;
BEGIN
  IF EXISTS (SELECT 1 FROM settings WHERE key=v_marker) THEN
    RETURN;
  END IF;

  SELECT id INTO v_loan_id FROM loans WHERE reference='LN-JUDE-15M-20260413' FOR UPDATE;
  IF v_loan_id IS NULL THEN
    RAISE EXCEPTION 'Jude loan LN-JUDE-15M-20260413 was not found';
  END IF;

  SELECT id INTO v_first_id FROM transactions
    WHERE loan_id=v_loan_id AND reference='RPY-JUDE-01' AND type='Loan repayment' AND status='completed' FOR UPDATE;
  SELECT id INTO v_second_id FROM transactions
    WHERE loan_id=v_loan_id AND reference='RPY-JUDE-02' AND type='Loan repayment' AND status='completed' FOR UPDATE;
  IF v_first_id IS NULL OR v_second_id IS NULL THEN
    RAISE EXCEPTION 'Jude first two repayment receipts are missing; refusing to rebuild the schedule';
  END IF;
  IF ABS((SELECT amount FROM transactions WHERE id=v_first_id)-3369406.91)>0.01
     OR ABS((SELECT amount FROM transactions WHERE id=v_second_id)-3369406.91)>0.01 THEN
    RAISE EXCEPTION 'Jude first two repayment amounts differ from the reconciled UGX 3,369,406.91 receipts';
  END IF;
  IF (SELECT COUNT(*) FROM loan_repayment_schedule WHERE loan_id=v_loan_id AND installment_number BETWEEN 1 AND 5)<>5 THEN
    RAISE EXCEPTION 'Jude loan does not have the expected five installments';
  END IF;

  -- The two UGX 3,369,406.91 receipts include UGX 187,031 extra principal each.
  -- Keep those months clear of penalties and recompute interest and later dues from the reduced balance.
  UPDATE transactions SET notes='Jude month 1: UGX 300,000 interest, UGX 3,069,406.91 principal including UGX 187,031 extra principal. No late penalty.'
    WHERE id=v_first_id;
  UPDATE transactions SET notes='Jude month 2: UGX 238,611.86 interest on the reduced balance, UGX 3,130,795.05 principal including UGX 187,031 extra principal. No late penalty.'
    WHERE id=v_second_id;

  DELETE FROM loan_charges WHERE loan_id=v_loan_id AND charge_type='Late payment penalty';

  UPDATE loan_repayment_schedule SET
    due_date=DATE '2026-05-13',opening_balance=15000000,principal=2882375.91,interest=300000,
    total_due=3182375.91,principal_paid=3069406.91,interest_paid=300000,
    paid_amount=3369406.91,status='paid',paid_at=(SELECT created_at FROM transactions WHERE id=v_first_id)
    WHERE loan_id=v_loan_id AND installment_number=1;
  UPDATE loan_repayment_schedule SET
    due_date=DATE '2026-06-13',opening_balance=11930593.09,principal=2943764.05,interest=238611.86,
    total_due=3182375.91,principal_paid=3130795.05,interest_paid=238611.86,
    paid_amount=3369406.91,status='paid',paid_at=(SELECT created_at FROM transactions WHERE id=v_second_id)
    WHERE loan_id=v_loan_id AND installment_number=2;

  UPDATE loan_repayment_schedule SET
    due_date=DATE '2026-07-13',opening_balance=8799798.04,principal=2875375.13,interest=175995.96,
    total_due=3051371.09,principal_paid=0,interest_paid=0,paid_amount=0,status='overdue',paid_at=NULL
    WHERE loan_id=v_loan_id AND installment_number=3;
  UPDATE loan_repayment_schedule SET
    due_date=DATE '2026-08-13',opening_balance=5924422.91,principal=2932882.63,interest=118488.46,
    total_due=3051371.09,principal_paid=0,interest_paid=0,paid_amount=0,status='overdue',paid_at=NULL
    WHERE loan_id=v_loan_id AND installment_number=4;
  UPDATE loan_repayment_schedule SET
    due_date=DATE '2026-09-13',opening_balance=2991540.28,principal=2991540.28,interest=59830.81,
    total_due=3051371.09,principal_paid=0,interest_paid=0,paid_amount=0,status='overdue',paid_at=NULL
    WHERE loan_id=v_loan_id AND installment_number=5;

  UPDATE loans SET balance=8799798.04,status='overdue',due_date=DATE '2026-09-13'
    WHERE id=v_loan_id;

  SELECT id INTO v_maturity_schedule_id FROM loan_repayment_schedule
    WHERE loan_id=v_loan_id ORDER BY installment_number DESC LIMIT 1;
  SELECT ROUND(8799798.04*p.late_penalty_rate/100,2) INTO v_monthly_penalty
    FROM loans l JOIN loan_products p ON p.id=l.product_id WHERE l.id=v_loan_id;

  -- Jude's term ended in September. From October onward the monthly base is
  -- the whole unpaid principal, not three separate installment principals.
  INSERT INTO loan_charges (loan_id,charge_type,amount,paid_amount,status,reason,schedule_id,penalty_period,assessed_at)
  SELECT v_loan_id,'Late payment penalty',v_monthly_penalty,0,'outstanding',
    'Post-maturity monthly penalty: 5% of full remaining principal UGX 8,799,798.04',
    v_maturity_schedule_id,periods.penalty_period,
    ((periods.penalty_period::date+1)::timestamp AT TIME ZONE 'Africa/Kampala')
  FROM generate_series(DATE '2026-10-13'::timestamp,v_today::timestamp,INTERVAL '1 month') AS periods(penalty_period)
  WHERE periods.penalty_period::date<v_today;

  INSERT INTO settings(key,value) VALUES (v_marker,'Jude paid first two installments interest-first; after September maturity, assessed 5% monthly on total remaining principal.')
    ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=NOW();
END
$reconcile_jude$;

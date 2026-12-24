-- One-time reconciliation requested for two historical loan ledgers.
-- The migration runner applies this in one transaction, so any failed
-- precondition rolls back the whole correction and allows a safe retry.
DO $migration$
DECLARE
  v_mary_id BIGINT;
  v_mary_member_id BIGINT;
  v_mary_name TEXT;
  v_chris_id BIGINT;
  v_chris_member_id BIGINT;
  v_chris_name TEXT;
  v_actor BIGINT;
  v_finance_department BIGINT;
  v_finance_account BIGINT;
  v_txn_id BIGINT;
  v_mary_payment_ids BIGINT[];
  v_finance_entry_id BIGINT;
  v_old_amount NUMERIC(18,2);
  v_entry_account BIGINT;
  v_entry_status TEXT;
  v_schedule_id BIGINT;
  v_opening NUMERIC(18,2);
  v_interest NUMERIC(18,2);
  v_principal NUMERIC(18,2);
  v_payment NUMERIC(18,2);
  v_monthly_payment NUMERIC(18,2);
  v_total NUMERIC(18,2);
  v_due DATE;
  v_paid_at TIMESTAMPTZ;
  v_entry_date DATE;
  v_i INTEGER;
  v_n INTEGER;
  v_ref TEXT;
  v_method TEXT;
  v_txn_method TEXT;
  v_amount NUMERIC(18,2);
  v_penalty_id BIGINT;
  v_existing_count INTEGER;
BEGIN
  IF EXISTS (SELECT 1 FROM settings WHERE key='maryChristopherRepaymentsReconciled20261214V3') THEN
    RAISE NOTICE 'Mary and Christopher loan reconciliation was already applied';
    RETURN;
  END IF;

  SELECT l.id,l.member_id,m.full_name INTO v_mary_id,v_mary_member_id,v_mary_name
  FROM loans l JOIN members m ON m.id=l.member_id
  WHERE l.reference='LN-MARY-25M-20260808' AND m.full_name ILIKE 'Mary Babirye'
  FOR UPDATE OF l;
  SELECT l.id,l.member_id,m.full_name INTO v_chris_id,v_chris_member_id,v_chris_name
  FROM loans l JOIN members m ON m.id=l.member_id
  WHERE l.reference='LN-CHRIS-7M-20261004' AND m.full_name ILIKE 'Christopher Muhoozi'
  FOR UPDATE OF l;
  IF v_mary_id IS NULL OR v_chris_id IS NULL THEN
    RAISE EXCEPTION 'Expected Mary or Christopher loan was not found; no loan data changed';
  END IF;

  SELECT id INTO v_actor FROM users
  WHERE active=true AND role='Credits Officer'
  ORDER BY id LIMIT 1;
  SELECT id INTO v_finance_department FROM departments WHERE code='finance';
  SELECT id INTO v_finance_account FROM finance_accounts
  WHERE account_code='GL-4104' AND active=true ORDER BY id LIMIT 1 FOR UPDATE;
  IF v_actor IS NULL OR v_finance_department IS NULL OR v_finance_account IS NULL THEN
    RAISE EXCEPTION 'Required Credits Officer or Finance ledger account is missing; no loan data changed';
  END IF;

  -- The August row was posted before this loan's first due month. Reverse its
  -- linked finance entry, if present, and remove the incorrect repayment.
  FOR v_txn_id,v_finance_entry_id IN
    SELECT id,finance_entry_id FROM transactions
    WHERE loan_id=v_mary_id AND type='Loan repayment'
      AND (created_at AT TIME ZONE 'Africa/Kampala')::date >= DATE '2026-08-01'
      AND (created_at AT TIME ZONE 'Africa/Kampala')::date < DATE '2026-09-01'
    FOR UPDATE
  LOOP
    IF v_finance_entry_id IS NOT NULL THEN
      SELECT finance_account_id,amount,status INTO v_entry_account,v_old_amount,v_entry_status
      FROM organization_finance_entries WHERE id=v_finance_entry_id FOR UPDATE;
      IF FOUND AND v_entry_status IN ('completed','approved') AND v_entry_account IS NOT NULL THEN
        UPDATE finance_accounts SET balance=balance-v_old_amount,updated_at=NOW()
        WHERE id=v_entry_account;
      END IF;
      UPDATE transactions SET finance_entry_id=NULL WHERE id=v_txn_id;
      BEGIN
        DELETE FROM organization_finance_entries WHERE id=v_finance_entry_id;
      EXCEPTION WHEN foreign_key_violation THEN
        UPDATE organization_finance_entries SET status='voided',
          description=description||' | Voided because the loan repayment was recorded in the loan month of disbursement.'
        WHERE id=v_finance_entry_id;
      END;
    END IF;
    BEGIN
      DELETE FROM transactions WHERE id=v_txn_id;
    EXCEPTION WHEN foreign_key_violation THEN
      UPDATE transactions SET status='voided',finance_entry_id=NULL,
        notes=TRIM(BOTH FROM COALESCE(notes,'')||' | August repayment voided: loan repayment cycle begins in September.')
      WHERE id=v_txn_id;
    END;
  END LOOP;

  SELECT ARRAY_AGG(id ORDER BY created_at,id) INTO v_mary_payment_ids
  FROM transactions
  WHERE loan_id=v_mary_id AND type='Loan repayment' AND status='completed'
    AND (created_at AT TIME ZONE 'Africa/Kampala')::date >= DATE '2026-09-01';
  IF COALESCE(CARDINALITY(v_mary_payment_ids),0)>4 THEN
    RAISE EXCEPTION 'Mary has more than four completed repayments after August; refusing to discard a receipt';
  END IF;

  DELETE FROM loan_charges WHERE loan_id=v_mary_id AND charge_type='Late payment penalty';
  v_opening := 25000000;
  v_monthly_payment := NULL;
  FOR v_i IN 1..10 LOOP
    v_due := (DATE '2026-08-08' + (v_i || ' months')::interval)::date;
    v_interest := ROUND(v_opening * 0.02,2);
    IF v_i=1 THEN v_amount := 4000000;
    ELSIF v_i=2 THEN v_amount := 3450000;
    ELSIF v_i=3 THEN v_amount := 1955000;
    ELSIF v_i=4 THEN v_amount := 2850000;
    ELSE
      v_n := 11-v_i;
      IF v_monthly_payment IS NULL THEN
        v_monthly_payment := ROUND(v_opening * 0.02 * POWER(1.02,v_n) / (POWER(1.02,v_n)-1),2);
      END IF;
      v_amount := v_monthly_payment;
    END IF;
    v_principal := LEAST(v_opening,ROUND(v_amount-v_interest,2));
    IF v_principal < 0 THEN RAISE EXCEPTION 'Mary payment is below the reducing-balance interest'; END IF;
    IF v_i=10 THEN v_principal := v_opening; v_amount := ROUND(v_principal+v_interest,2); END IF;
    v_total := ROUND(v_principal+v_interest,2);

    IF v_i<=4 THEN
      v_paid_at := (v_due::timestamp + TIME '12:00') AT TIME ZONE 'Africa/Kampala';
      IF COALESCE(CARDINALITY(v_mary_payment_ids),0)>=v_i THEN
        v_txn_id := v_mary_payment_ids[v_i];
        SELECT finance_entry_id,method,created_at INTO v_finance_entry_id,v_txn_method,v_paid_at
        FROM transactions WHERE id=v_txn_id FOR UPDATE;
        UPDATE transactions SET amount=v_amount,method=v_txn_method,status='completed',
          notes='Reconciled to the member-reported monthly payment; interest applied first at 2% on the opening principal.',
          verified_by=COALESCE(verified_by,v_actor),verified_at=COALESCE(verified_at,v_paid_at)
        WHERE id=v_txn_id;
      ELSE
        v_ref := 'RPY-MARY-' || to_char(v_due,'YYYYMMDD');
        v_txn_method := 'Unspecified';
        INSERT INTO transactions
          (reference,receipt_number,member_id,loan_id,type,method,amount,status,external_reference,notes,
           recorded_by,verified_by,verified_at,created_at,submission_source)
        VALUES (v_ref,v_ref,v_mary_member_id,v_mary_id,'Loan repayment','Unspecified',v_amount,'completed',v_ref,
          'Reconciled from the member-reported monthly payment; interest applied first at 2% on opening principal.',
          v_actor,v_actor,v_paid_at,v_paid_at,'staff')
        RETURNING id INTO v_txn_id;
        v_finance_entry_id := NULL;
      END IF;
      v_ref := 'MARY-' || to_char(v_due,'YYYYMMDD');
      v_entry_date := (v_paid_at AT TIME ZONE 'Africa/Kampala')::date;

      IF v_finance_entry_id IS NULL THEN
        INSERT INTO organization_finance_entries
          (department_id,reference,entry_type,category,description,counterparty,payment_method,amount,status,
           receipt_number,transaction_date,recorded_by,approved_by,approved_at,finance_account_id)
        VALUES (v_finance_department,'FIN-CORR-'||v_ref,'income','Loan repayment',
          'Reconciled monthly loan repayment from '||v_mary_name||' ('||to_char(v_entry_date,'YYYY-MM-DD')||').',
          v_mary_name,v_txn_method,v_amount,'completed','FRC-CORR-'||v_ref,v_entry_date,v_actor,v_actor,v_paid_at,v_finance_account)
        RETURNING id INTO v_finance_entry_id;
        UPDATE finance_accounts SET balance=balance+v_amount,updated_at=NOW() WHERE id=v_finance_account;
        UPDATE transactions SET finance_entry_id=v_finance_entry_id WHERE id=v_txn_id;
      ELSE
        SELECT finance_account_id,amount INTO v_entry_account,v_old_amount
        FROM organization_finance_entries WHERE id=v_finance_entry_id FOR UPDATE;
        IF NOT FOUND THEN
          RAISE EXCEPTION 'A Mary repayment points to a missing finance entry';
        END IF;
        UPDATE organization_finance_entries SET amount=v_amount,transaction_date=v_entry_date,
          payment_method=v_txn_method,status='completed',approved_by=COALESCE(approved_by,v_actor),
          approved_at=COALESCE(approved_at,v_paid_at)
        WHERE id=v_finance_entry_id;
        IF v_entry_account IS NOT NULL THEN
          UPDATE finance_accounts SET balance=balance+(v_amount-v_old_amount),updated_at=NOW()
          WHERE id=v_entry_account;
        END IF;
      END IF;
    END IF;

    INSERT INTO loan_repayment_schedule
      (loan_id,installment_number,due_date,opening_balance,principal,interest,total_due,
       principal_paid,interest_paid,paid_amount,status,paid_at)
    VALUES (v_mary_id,v_i,v_due,v_opening,v_principal,v_interest,v_total,
      CASE WHEN v_i<=4 THEN v_principal ELSE 0 END,
      CASE WHEN v_i<=4 THEN v_interest ELSE 0 END,
      CASE WHEN v_i<=4 THEN v_total ELSE 0 END,
      CASE WHEN v_i<=4 THEN 'paid' ELSE 'upcoming' END,
      CASE WHEN v_i<=4 THEN v_paid_at ELSE NULL END)
    ON CONFLICT (loan_id,installment_number) DO UPDATE SET
      due_date=EXCLUDED.due_date,opening_balance=EXCLUDED.opening_balance,
      principal=EXCLUDED.principal,interest=EXCLUDED.interest,total_due=EXCLUDED.total_due,
      principal_paid=EXCLUDED.principal_paid,interest_paid=EXCLUDED.interest_paid,
      paid_amount=EXCLUDED.paid_amount,status=EXCLUDED.status,paid_at=EXCLUDED.paid_at;
    v_opening := ROUND(v_opening-v_principal,2);
  END LOOP;
  UPDATE loans SET balance=v_opening,status='active',due_date=DATE '2027-06-08' WHERE id=v_mary_id;

  -- Christopher's one-month loan: record the two statement payments and
  -- allocate the first receipt to the assessed penalty, interest, then principal.
  SELECT id INTO v_schedule_id FROM loan_repayment_schedule
  WHERE loan_id=v_chris_id AND installment_number=1 FOR UPDATE;
  IF v_schedule_id IS NULL THEN RAISE EXCEPTION 'Christopher first installment is missing'; END IF;
  DELETE FROM loan_charges WHERE loan_id=v_chris_id AND charge_type='Late payment penalty';
  INSERT INTO loan_charges
    (loan_id,charge_type,amount,paid_amount,status,reason,schedule_id,penalty_period,assessed_at,settled_at)
  VALUES (v_chris_id,'Late payment penalty',350000,350000,'settled',
    '5% penalty on UGX 7,000,000 principal after the 7 Nov 2026 due date',v_schedule_id,
    DATE '2026-11-07','2026-11-08 12:00:00+03','2026-11-30 12:00:00+03')
  RETURNING id INTO v_penalty_id;
  -- Reassess on Dec 8 using only principal still overdue after the Nov 30
  -- and Dec 5 receipts. The Nov penalty and first-month interest were cleared.
  INSERT INTO loan_charges
    (loan_id,charge_type,amount,paid_amount,status,reason,schedule_id,penalty_period,assessed_at)
  VALUES (v_chris_id,'Late payment penalty',224500,0,'outstanding',
    '5% monthly penalty on UGX 4,490,000 overdue principal remaining on 8 Dec 2026',v_schedule_id,
    DATE '2026-12-07','2026-12-08 12:00:00+03')
  ON CONFLICT (loan_id,schedule_id,penalty_period,charge_type)
    WHERE charge_type='Late payment penalty' AND schedule_id IS NOT NULL AND penalty_period IS NOT NULL
    DO UPDATE SET amount=EXCLUDED.amount,paid_amount=0,status='outstanding',reason=EXCLUDED.reason,
      assessed_at=EXCLUDED.assessed_at;
  UPDATE loan_repayment_schedule SET due_date=DATE '2026-11-07',opening_balance=7000000,
    principal=7000000,interest=140000,total_due=7140000,principal_paid=2510000,interest_paid=140000,
    paid_amount=2650000,status='overdue',paid_at=NULL WHERE id=v_schedule_id;
  UPDATE loans SET balance=4490000,status='overdue',due_date=DATE '2026-11-07' WHERE id=v_chris_id;

  FOR v_i IN 1..2 LOOP
    IF v_i=1 THEN
      v_due:=DATE '2026-11-30'; v_method:='Bank transfer'; v_amount:=2000000; v_ref:='RPY-173A7BFD';
    ELSE
      v_due:=DATE '2026-12-05'; v_method:='Mobile Money'; v_amount:=1000000; v_ref:='RPY-0FCAC2FC';
    END IF;
    v_paid_at := (v_due::timestamp + TIME '12:00') AT TIME ZONE 'Africa/Kampala';
    SELECT COUNT(*) INTO v_existing_count FROM transactions
    WHERE loan_id=v_chris_id AND type='Loan repayment'
      AND (created_at AT TIME ZONE 'Africa/Kampala')::date=v_due;
    IF v_existing_count>1 THEN
      RAISE EXCEPTION 'Christopher has multiple repayment rows on %; refusing to discard receipts',v_due;
    ELSIF v_existing_count=1 THEN
      SELECT id,finance_entry_id INTO v_txn_id,v_finance_entry_id FROM transactions
      WHERE loan_id=v_chris_id AND type='Loan repayment'
        AND (created_at AT TIME ZONE 'Africa/Kampala')::date=v_due FOR UPDATE;
      UPDATE transactions SET amount=v_amount,method=v_method,status='completed',external_reference=v_ref,
        notes='Reconciled from the member-provided repayment statement; payment allocated to charges, interest, then principal.',
        created_at=v_paid_at,verified_by=v_actor,verified_at=v_paid_at WHERE id=v_txn_id;
    ELSE
      INSERT INTO transactions
        (reference,receipt_number,member_id,loan_id,type,method,amount,status,external_reference,notes,
         recorded_by,verified_by,verified_at,created_at,submission_source)
      VALUES (v_ref,v_ref,v_chris_member_id,v_chris_id,'Loan repayment',v_method,v_amount,'completed',v_ref,
        'Reconciled from the member-provided repayment statement; payment allocated to charges, interest, then principal.',
        v_actor,v_actor,v_paid_at,v_paid_at,'staff') RETURNING id INTO v_txn_id;
      v_finance_entry_id:=NULL;
    END IF;
    IF v_finance_entry_id IS NULL THEN
      INSERT INTO organization_finance_entries
        (department_id,reference,entry_type,category,description,counterparty,payment_method,amount,status,
         receipt_number,transaction_date,recorded_by,approved_by,approved_at,finance_account_id)
      VALUES (v_finance_department,'FIN-CORR-'||v_ref,'income','Loan repayment',
        'Reconciled statement repayment from '||v_chris_name||' ('||to_char(v_due,'YYYY-MM-DD')||').',
        v_chris_name,v_method,v_amount,'completed','FRC-CORR-'||v_ref,v_due,v_actor,v_actor,v_paid_at,v_finance_account)
      RETURNING id INTO v_finance_entry_id;
      UPDATE finance_accounts SET balance=balance+v_amount,updated_at=NOW() WHERE id=v_finance_account;
      UPDATE transactions SET finance_entry_id=v_finance_entry_id WHERE id=v_txn_id;
    ELSE
      SELECT finance_account_id,amount INTO v_entry_account,v_old_amount
      FROM organization_finance_entries WHERE id=v_finance_entry_id FOR UPDATE;
      IF NOT FOUND THEN RAISE EXCEPTION 'A Christopher repayment points to a missing finance entry'; END IF;
      UPDATE organization_finance_entries SET amount=v_amount,transaction_date=v_due,
        payment_method=v_method,status='completed',approved_by=COALESCE(approved_by,v_actor),
        approved_at=COALESCE(approved_at,v_paid_at) WHERE id=v_finance_entry_id;
      IF v_entry_account IS NOT NULL THEN
        UPDATE finance_accounts SET balance=balance+(v_amount-v_old_amount),updated_at=NOW()
        WHERE id=v_entry_account;
      END IF;
    END IF;
  END LOOP;

  UPDATE settings SET value=(SELECT ROUND(balance)::text FROM finance_accounts WHERE id=v_finance_account),updated_at=NOW()
  WHERE key='organizationBankBalance';
  IF NOT FOUND THEN
    INSERT INTO settings(key,value) SELECT 'organizationBankBalance',ROUND(balance)::text
    FROM finance_accounts WHERE id=v_finance_account
    ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=NOW();
  END IF;
  INSERT INTO settings(key,value) VALUES
    ('maryChristopherRepaymentsReconciled20261214V3','Completed by system:auto-update');
END
$migration$;

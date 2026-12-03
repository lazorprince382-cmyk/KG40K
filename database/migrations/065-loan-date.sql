ALTER TABLE loans ADD COLUMN IF NOT EXISTS loan_date DATE;
UPDATE loans SET loan_date=(disbursed_at AT TIME ZONE 'Africa/Kampala')::date
WHERE loan_date IS NULL AND disbursed_at IS NOT NULL;

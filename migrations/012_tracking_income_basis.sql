BEGIN;

ALTER TABLE payroll_weeks
    ADD COLUMN IF NOT EXISTS tracking_basis_amount NUMERIC(14,4);

-- Preserve the existing tracking calculation for previously synced weeks.
UPDATE payroll_weeks
SET tracking_basis_amount = gross_amount
WHERE tracking_basis_amount IS NULL
  AND gross_amount IS NOT NULL;

COMMIT;

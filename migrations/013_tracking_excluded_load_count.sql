BEGIN;

ALTER TABLE payroll_weeks
    ADD COLUMN IF NOT EXISTS tracking_excluded_load_count INTEGER
        CHECK (tracking_excluded_load_count >= 0);

COMMIT;

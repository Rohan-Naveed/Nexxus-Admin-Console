BEGIN;

CREATE TABLE IF NOT EXISTS tracking_excluded_drivers (
    id              SERIAL PRIMARY KEY,
    driver_name     TEXT NOT NULL CHECK (btrim(driver_name) <> ''),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by      TEXT,
    updated_by      TEXT
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_tracking_excluded_drivers_name
    ON tracking_excluded_drivers (lower(btrim(driver_name)));

COMMIT;

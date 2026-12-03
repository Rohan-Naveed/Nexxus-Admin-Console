import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function TrackingExclusionsTab({ service }) {
  const [drivers, setDrivers] = useState([]);
  const [driverName, setDriverName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    service
      .fetchAll()
      .then((rows) => {
        if (!cancelled) setDrivers(rows);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Could not load excluded drivers.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [service]);

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const created = await service.create(driverName);
      setDrivers((current) =>
        [...current, created].sort((a, b) =>
          a.driverName.localeCompare(b.driverName),
        ),
      );
      setDriverName("");
    } catch (err) {
      setError(err.message || "Could not add this driver.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(driver) {
    if (
      !window.confirm(
        `Remove "${driver.driverName}" from tracking exclusions?`,
      )
    ) {
      return;
    }
    setSaving(true);
    setError("");
    try {
      await service.remove(driver.id);
      setDrivers((current) => current.filter((item) => item.id !== driver.id));
    } catch (err) {
      setError(err.message || "Could not remove this driver.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="content-stack">
      <div className="panel">
        <div className="section-head">
          <div>
            <div className="panel-title">Tracking income exclusions</div>
            <div className="panel-sub">
              Loads assigned to these drivers will not contribute to tracking
              income. Names match regardless of capitalization or surrounding
              spaces; all other drivers remain eligible.
            </div>
          </div>
        </div>

        <form className="form-row" onSubmit={submit}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label" htmlFor="tracking-excluded-driver">
              Driver name
            </label>
            <input
              id="tracking-excluded-driver"
              className="form-input"
              value={driverName}
              maxLength={120}
              onChange={(event) => setDriverName(event.target.value)}
              placeholder="Enter the driver name as shown in the sheet"
              required
            />
          </div>
          <button
            className="primary-btn category-add-btn"
            type="submit"
            disabled={saving || loading}
          >
            <Plus size={15} strokeWidth={2.25} />
            Add exclusion
          </button>
        </form>

        {error && <div className="form-error">{error}</div>}

        {loading ? (
          <div className="empty-row">Loading excluded drivers...</div>
        ) : drivers.length === 0 ? (
          <div className="empty-row">
            No drivers are excluded. All driver loads remain eligible for
            tracking income.
          </div>
        ) : (
          <div className="tracking-exclusion-grid">
            {drivers.map((driver) => (
              <div className="list-card tracking-exclusion-card" key={driver.id}>
                <div className="tracking-exclusion-details">
                  <div className="list-card-title">{driver.driverName}</div>
                  <div className="panel-sub">Excluded from tracking income</div>
                </div>
                <button
                  className="tracking-exclusion-remove"
                  type="button"
                  disabled={saving}
                  onClick={() => remove(driver)}
                  aria-label={`Remove ${driver.driverName} from tracking exclusions`}
                  title="Remove exclusion"
                >
                  <Trash2 size={15} />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

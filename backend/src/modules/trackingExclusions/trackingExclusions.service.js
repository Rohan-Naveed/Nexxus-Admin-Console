const { dbQuery, dbExecute } = require("../../db/helpers");
const queries = require("../../../config/db.json").trackingExcludedDrivers;
const { ApiError } = require("../../middleware/errorHandler");

function toApiShape(row) {
  return {
    id: row.id,
    driverName: row.driver_name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    createdBy: row.created_by,
    updatedBy: row.updated_by,
  };
}

async function fetchAll() {
  const rows = await dbQuery(
    queries.selectAll,
    [],
    "trackingExcludedDrivers.selectAll",
  );
  return rows.map(toApiShape);
}

async function fetchNames() {
  const rows = await dbQuery(
    queries.selectNames,
    [],
    "trackingExcludedDrivers.selectNames",
  );
  return rows.map((row) => row.driver_name);
}

async function create(input, actor) {
  const driverName = String(input?.driverName ?? "").trim();
  if (!driverName) {
    throw new ApiError(400, "A driver name is required.");
  }
  if (driverName.length > 120) {
    throw new ApiError(400, "Driver names must be 120 characters or fewer.");
  }

  try {
    const rows = await dbQuery(
      queries.insert,
      [driverName, actor ?? null],
      "trackingExcludedDrivers.insert",
    );
    return toApiShape(rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      throw new ApiError(
        409,
        "This driver is already excluded from tracking income.",
      );
    }
    throw err;
  }
}

async function remove(id) {
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId) || parsedId < 1) {
    throw new ApiError(400, "A valid driver exclusion ID is required.");
  }
  const rowCount = await dbExecute(
    queries.delete,
    [parsedId],
    "trackingExcludedDrivers.delete",
  );
  if (rowCount === 0) {
    throw new ApiError(404, `Tracking exclusion ${parsedId} not found.`);
  }
  return { id: parsedId, deleted: true };
}

module.exports = { fetchAll, fetchNames, create, remove };

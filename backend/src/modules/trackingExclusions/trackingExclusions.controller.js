const service = require("./trackingExclusions.service");

async function list(req, res) {
  res.json(await service.fetchAll());
}

async function create(req, res) {
  res.status(201).json(await service.create(req.body, req.user.email));
}

async function remove(req, res) {
  res.json(await service.remove(req.params.id));
}

module.exports = { list, create, remove };

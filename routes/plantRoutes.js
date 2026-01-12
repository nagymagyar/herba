const express = require("express");
const router = express.Router();
const controller = require("../controllers/plantController");

router.get("/", controller.listPlants);

module.exports = router;
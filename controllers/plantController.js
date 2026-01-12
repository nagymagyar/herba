const plantModel = require("../models/plantModel");

async function listPlants(req, res) {
    const plants = await plantModel.getAllPlants();
    res.render("plants", { plants });
}

module.exports = { listPlants };
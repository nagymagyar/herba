const axios = require("axios");

async function getAllPlants() {
    const response = await axios.get("http://localhost:3000/plants", {
        headers: { "x-app-key": "IDE_A_BACKEND_KULCS" }
    });
    return response.data;
}

module.exports = { getAllPlants };
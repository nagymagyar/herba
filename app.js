const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

const plantRoutes = require("./routes/plantRoutes");
app.use("/", plantRoutes);

app.listen(4000, () => {
    console.log("Kliens fut: http://localhost:4000");
});
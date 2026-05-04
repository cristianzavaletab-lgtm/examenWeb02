const express = require("express");
const path = require("path");
require("dotenv").config();

const generosRoutes = require("./routes/generos.routes");
const peliculasRoutes = require("./routes/peliculas.routes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
  res.render("index");
});

app.use("/generos", generosRoutes);
app.use("/peliculas", peliculasRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
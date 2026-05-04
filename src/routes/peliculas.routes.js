const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  listarPeliculas,
  formularioCrearPelicula,
  crearPelicula,
  formularioEditarPelicula,
  actualizarPelicula,
  eliminarPelicula
} = require("../controllers/peliculasController");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const tiposPermitidos = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

  if (tiposPermitidos.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Solo se permiten imágenes JPG, JPEG, PNG o WEBP."));
  }
};

const upload = multer({
  storage,
  fileFilter
});

router.get("/", listarPeliculas);
router.get("/crear", formularioCrearPelicula);
router.post("/crear", upload.single("caratula"), crearPelicula);

router.get("/editar/:id", formularioEditarPelicula);
router.post("/editar/:id", upload.single("caratula"), actualizarPelicula);

router.post("/eliminar/:id", eliminarPelicula);

module.exports = router;
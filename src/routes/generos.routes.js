const express = require("express");
const router = express.Router();

const {
  listarGeneros,
  formularioCrearGenero,
  crearGenero,
  formularioEditarGenero,
  actualizarGenero,
  eliminarGenero
} = require("../controllers/generosController");

router.get("/", listarGeneros);
router.get("/crear", formularioCrearGenero);
router.post("/crear", crearGenero);
router.get("/editar/:id", formularioEditarGenero);
router.post("/editar/:id", actualizarGenero);
router.post("/eliminar/:id", eliminarGenero);

module.exports = router;
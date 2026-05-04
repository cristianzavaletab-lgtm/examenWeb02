const supabase = require("../config/supabase");

const listarGeneros = async (req, res) => {
  try {
    const { data: generos, error } = await supabase
      .from("generos")
      .select("*")
      .order("id_genero", { ascending: false });

    if (error) throw error;

    res.render("generos/index", { generos });
  } catch (error) {
    res.send("Error al listar géneros: " + error.message);
  }
};

const formularioCrearGenero = (req, res) => {
  res.render("generos/create", { error: null });
};

const crearGenero = async (req, res) => {
  try {
    const { nombre } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.render("generos/create", {
        error: "El nombre del género es obligatorio."
      });
    }

    const { error } = await supabase
      .from("generos")
      .insert([{ nombre: nombre.trim() }]);

    if (error) throw error;

    res.redirect("/generos");
  } catch (error) {
    res.send("Error al crear género: " + error.message);
  }
};

const formularioEditarGenero = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: genero, error } = await supabase
      .from("generos")
      .select("*")
      .eq("id_genero", id)
      .single();

    if (error) throw error;

    res.render("generos/edit", {
      genero,
      error: null
    });
  } catch (error) {
    res.send("Error al cargar género: " + error.message);
  }
};

const actualizarGenero = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;

    if (!nombre || nombre.trim() === "") {
      const { data: genero } = await supabase
        .from("generos")
        .select("*")
        .eq("id_genero", id)
        .single();

      return res.render("generos/edit", {
        genero,
        error: "El nombre del género es obligatorio."
      });
    }

    const { error } = await supabase
      .from("generos")
      .update({ nombre: nombre.trim() })
      .eq("id_genero", id);

    if (error) throw error;

    res.redirect("/generos");
  } catch (error) {
    res.send("Error al actualizar género: " + error.message);
  }
};

const eliminarGenero = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("generos")
      .delete()
      .eq("id_genero", id);

    if (error) throw error;

    res.redirect("/generos");
  } catch (error) {
    res.send("Error al eliminar género: " + error.message);
  }
};

module.exports = {
  listarGeneros,
  formularioCrearGenero,
  crearGenero,
  formularioEditarGenero,
  actualizarGenero,
  eliminarGenero
};
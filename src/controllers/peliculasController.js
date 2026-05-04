const supabase = require("../config/supabase");

const listarPeliculas = async (req, res) => {
  try {
    const { data: peliculas, error } = await supabase
      .from("peliculas")
      .select(`
        id_pelicula,
        titulo,
        anio,
        caratula,
        generos (
          id_genero,
          nombre
        )
      `)
      .order("id_pelicula", { ascending: false });

    if (error) throw error;

    res.render("peliculas/index", { peliculas });
  } catch (error) {
    res.send("Error al listar películas: " + error.message);
  }
};

const formularioCrearPelicula = async (req, res) => {
  try {
    const { data: generos, error } = await supabase
      .from("generos")
      .select("*")
      .order("nombre", { ascending: true });

    if (error) throw error;

    res.render("peliculas/create", {
      generos,
      error: null
    });
  } catch (error) {
    res.send("Error al cargar formulario: " + error.message);
  }
};

const crearPelicula = async (req, res) => {
  try {
    const { titulo, anio, id_genero } = req.body;

    const { data: generos } = await supabase
      .from("generos")
      .select("*")
      .order("nombre", { ascending: true });

    if (!titulo || !anio || !id_genero) {
      return res.render("peliculas/create", {
        generos,
        error: "El título, año y género son obligatorios."
      });
    }

    let caratulaUrl = null;

    if (req.file) {
      const extension = req.file.originalname.split(".").pop();
      const nombreArchivo = `${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("caratulas")
        .upload(nombreArchivo, req.file.buffer, {
          contentType: req.file.mimetype
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("caratulas")
        .getPublicUrl(nombreArchivo);

      caratulaUrl = data.publicUrl;
    }

    const { error } = await supabase
      .from("peliculas")
      .insert([
        {
          titulo: titulo.trim(),
          anio: Number(anio),
          caratula: caratulaUrl,
          id_genero: Number(id_genero)
        }
      ]);

    if (error) throw error;

    res.redirect("/peliculas");
  } catch (error) {
    res.send("Error al crear película: " + error.message);
  }
};

const formularioEditarPelicula = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: pelicula, error: peliculaError } = await supabase
      .from("peliculas")
      .select("*")
      .eq("id_pelicula", id)
      .single();

    if (peliculaError) throw peliculaError;

    const { data: generos, error: generosError } = await supabase
      .from("generos")
      .select("*")
      .order("nombre", { ascending: true });

    if (generosError) throw generosError;

    res.render("peliculas/edit", {
      pelicula,
      generos,
      error: null
    });
  } catch (error) {
    res.send("Error al cargar película: " + error.message);
  }
};

const actualizarPelicula = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, anio, id_genero, caratula_actual } = req.body;

    const { data: generos } = await supabase
      .from("generos")
      .select("*")
      .order("nombre", { ascending: true });

    if (!titulo || !anio || !id_genero) {
      const { data: pelicula } = await supabase
        .from("peliculas")
        .select("*")
        .eq("id_pelicula", id)
        .single();

      return res.render("peliculas/edit", {
        pelicula,
        generos,
        error: "El título, año y género son obligatorios."
      });
    }

    let caratulaUrl = caratula_actual;

    if (req.file) {
      const extension = req.file.originalname.split(".").pop();
      const nombreArchivo = `${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("caratulas")
        .upload(nombreArchivo, req.file.buffer, {
          contentType: req.file.mimetype
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("caratulas")
        .getPublicUrl(nombreArchivo);

      caratulaUrl = data.publicUrl;
    }

    const { error } = await supabase
      .from("peliculas")
      .update({
        titulo: titulo.trim(),
        anio: Number(anio),
        caratula: caratulaUrl,
        id_genero: Number(id_genero)
      })
      .eq("id_pelicula", id);

    if (error) throw error;

    res.redirect("/peliculas");
  } catch (error) {
    res.send("Error al actualizar película: " + error.message);
  }
};

const eliminarPelicula = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("peliculas")
      .delete()
      .eq("id_pelicula", id);

    if (error) throw error;

    res.redirect("/peliculas");
  } catch (error) {
    res.send("Error al eliminar película: " + error.message);
  }
};

module.exports = {
  listarPeliculas,
  formularioCrearPelicula,
  crearPelicula,
  formularioEditarPelicula,
  actualizarPelicula,
  eliminarPelicula
};
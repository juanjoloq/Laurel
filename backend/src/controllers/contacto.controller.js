const  Contacto  = require("../models/Contacto");

exports.GuardarMensaje = async (req, res) => {
  try {
    const { nombre, email, mensaje } = req.body; // Nombres según front

    if (!nombre || !email || !mensaje) {
      return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    const nuevoMensaje = await Contacto.create({
      Nombre: nombre,
      Correo: email,
      Mensaje: mensaje,
    });

    res.status(201).json(nuevoMensaje);
  } catch (error) {
    console.error("Error al guardar el mensaje:", error);
    res.status(500).json({ message: "Error al guardar el mensaje" });
  }
};

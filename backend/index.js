const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./src/config/database");

// IMPORTAR MODELO Producto
const Producto = require("./src/models/Producto");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Rutas principales
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// importar rutas
const contactoRoutes = require("./src/routes/contacto.routes");
app.use("/api/contacto", contactoRoutes);
const productoRoutes = require("./src/routes/producto.routes");
app.use("/api/producto", productoRoutes);

// Productos iniciales para crear si no existen
const productosIniciales = [
  { nombre: "Over The Win Mujer - Amarillo/Negro", precio: 130.000, categoria: "laurel" },
  { nombre: "Chaqueta The Win Hombre - Verde", precio: 130.000, categoria: "laurel" },
  { nombre: "Oversized The Win Hombre - Negra", precio: 130.000, categoria: "laurel" },
  { nombre: "Oversized The Win Mujer - Negra", precio: 130.000, categoria: "laurel"},
  { nombre: "Camisa The Win Hombre - Negra", precio: 130.000, categoria: "hombre"},
  { nombre: "Chaqueta The Win Hombre - Blanca", precio: 130.000, categoria: "hombre"},
  { nombre: "Camisa The Win Hombre - Blanca", precio: 130.000, categoria: "hombre"},
  { nombre: "Chaqueta The Win Hombre - Negra", precio: 130.000, categoria: "hombre"},
  { nombre: "Camiseta The Win Mujer - Negra", precio: 130.000, categoria: "mujer"},
  { nombre: "Chaqueta The Win Mujer - Negra", precio: 130.000, categoria: "mujer"},
  { nombre: "Camiseta The Win Mujer - Negra", precio: 130.000, categoria: "mujer"},
  { nombre: "Camiseta The Win Mujer - Blanca", precio: 130.000, categoria: "mujer"},
];

async function iniciar() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conectado a la base de datos");

    await sequelize.sync({ alter: true });
    console.log("✅ Tablas sincronizadas");

    // Insertar productos iniciales si no existen
    for (const prod of productosIniciales) {
      const [producto, created] = await Producto.findOrCreate({
        where: { nombre: prod.nombre },
        defaults: prod,
      });
      if (created) {
        console.log(`Producto creado: ${producto.nombre}`);
      }
    }

    // Finalmente arrancar el servidor
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Error al iniciar la aplicación:", error);
  }
}


iniciar();

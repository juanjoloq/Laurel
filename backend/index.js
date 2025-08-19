const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./src/config/database");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Rutas de ejemplo
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// Probar conexión Sequelize
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Conectado a la base de datos");
  })
  .catch((err) => {
    console.error("❌ Error al conectar:", err);
  });

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

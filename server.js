const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Conexión MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/prueba_form", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Conectado a MongoDB"))
.catch(err => console.error("❌ Error de conexión:", err));

// Esquema con paquete
const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  correo: String,
  paquete: String
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

// Ruta para guardar datos
app.post("/guardar", async (req, res) => {
  try {
    const nuevo = new Usuario({
      nombre: req.body.nombre,
      correo: req.body.correo,
      paquete: req.body.paquete
    });
    await nuevo.save();
    res.json({ mensaje: "Usuario inscrito en Paquete " + req.body.paquete });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Servidor
app.listen(3000, () => {
  console.log("🚀 Servidor en http://localhost:3000");
});

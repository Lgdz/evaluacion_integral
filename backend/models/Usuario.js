const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  usuario: { type: String, required: true, unique: true, trim: true },
  clave: { type: String, required: true },
  nombre: { type: String, required: true }
}, { versionKey: false });

module.exports = mongoose.model("Usuario", usuarioSchema);
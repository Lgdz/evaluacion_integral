const mongoose = require("mongoose");

const solicitudSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  titulo: { type: String, required: true, trim: true },
  estado: { type: String, required: true, default: "Pendiente" }
}, { versionKey: false });

module.exports = mongoose.model("Solicitud", solicitudSchema);
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Usuario = require("./models/Usuario");
const Solicitud = require("./models/Solicitud");

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("Falta la variable MONGO_URI en el archivo .env");
  process.exit(1);
}

const usuariosPrueba = [
  { id: 1, usuario: "admin", clave: bcrypt.hashSync("123", 10), nombre: "Administrador" },
  { id: 2, usuario: "estudiante", clave: bcrypt.hashSync("123", 10), nombre: "Juan Pérez" }
];

const solicitudesPrueba = [
  { id: 101, titulo: "Constancia de estudios", estado: "Pendiente" },
  { id: 102, titulo: "Certificado de notas", estado: "Aprobado" },
  { id: 103, titulo: "Reserva de matrícula", estado: "En revisión" },
  { id: 104, titulo: "Convalidación de curso", estado: "Pendiente" }
];

async function poblarBaseDeDatos() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Conectado a MongoDB Atlas...");

    await Usuario.deleteMany({});
    await Solicitud.deleteMany({});

    await Usuario.insertMany(usuariosPrueba);
    await Solicitud.insertMany(solicitudesPrueba);

    console.log("Datos de prueba insertados correctamente (2 usuarios, 4 solicitudes).");
  } catch (error) {
    console.error("Error al cargar datos de prueba:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

poblarBaseDeDatos();
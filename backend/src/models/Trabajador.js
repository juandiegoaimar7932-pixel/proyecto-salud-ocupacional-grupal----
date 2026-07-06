const mongoose = require('mongoose');

const trabajadorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  dni: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ['Admin', 'Responsable', 'Trabajador'], default: 'Trabajador' },
  areaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Area' }
});

module.exports = mongoose.model('Trabajador', trabajadorSchema);

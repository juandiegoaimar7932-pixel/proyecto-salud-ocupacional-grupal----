const mongoose = require('mongoose');

const asistenciaSchema = new mongoose.Schema({
  trabajadorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trabajador', required: true },
  fecha: { type: Date, default: Date.now },
  observaciones: { type: String }
});

module.exports = mongoose.model('Asistencia', asistenciaSchema);

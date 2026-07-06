const mongoose = require('mongoose');

const campanaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  fechaInicio: { type: Date, required: true },
  fechaFin: { type: Date, required: true },
  tipoEvaluacion: { type: String },
  areasSeleccionadas: [{ type: String }],
  estado: { type: String, enum: ['Programada', 'En curso', 'Finalizada'], default: 'Programada' }
});

module.exports = mongoose.model('Campana', campanaSchema);

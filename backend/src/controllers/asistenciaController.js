const Asistencia = require('../models/Asistencia');

const registerAsistencia = async (req, res) => {
  try {
    const nuevaAsistencia = new Asistencia(req.body);
    await nuevaAsistencia.save();
    await nuevaAsistencia.populate('trabajadorId');
    res.status(201).json({ message: 'Asistencia registrada exitosamente', asistencia: nuevaAsistencia });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const getAsistencias = async (req, res) => {
  try {
    const asistencias = await Asistencia.find().populate('trabajadorId');
    res.json(asistencias);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const updateAsistencia = async (req, res) => {
  try {
    const asistencia = await Asistencia.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('trabajadorId');
    if (!asistencia) {
      return res.status(404).json({ message: 'Asistencia no encontrada' });
    }
    res.json({ message: 'Asistencia actualizada exitosamente', asistencia });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const deleteAsistencia = async (req, res) => {
  try {
    const asistencia = await Asistencia.findByIdAndDelete(req.params.id);
    if (!asistencia) {
      return res.status(404).json({ message: 'Asistencia no encontrada' });
    }
    res.json({ message: 'Asistencia eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

module.exports = { registerAsistencia, getAsistencias, updateAsistencia, deleteAsistencia };

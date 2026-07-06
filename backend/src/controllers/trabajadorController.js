const Trabajador = require('../models/Trabajador');

const getTrabajadores = async (req, res) => {
  try {
    const trabajadores = await Trabajador.find().populate('areaId');
    res.json(trabajadores);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const getTrabajadorByDNI = async (req, res) => {
  try {
    const trabajador = await Trabajador.findOne({ dni: req.params.dni });
    if (!trabajador) {
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }
    res.json(trabajador);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const createTrabajador = async (req, res) => {
  try {
    const nuevoTrabajador = new Trabajador(req.body);
    await nuevoTrabajador.save();
    res.status(201).json({ message: 'Trabajador creado exitosamente', trabajador: nuevoTrabajador });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const updateTrabajador = async (req, res) => {
  try {
    const trabajador = await Trabajador.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!trabajador) {
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }
    res.json({ message: 'Trabajador actualizado exitosamente', trabajador });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const deleteTrabajador = async (req, res) => {
  try {
    const trabajador = await Trabajador.findByIdAndDelete(req.params.id);
    if (!trabajador) {
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }
    res.json({ message: 'Trabajador eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

module.exports = { getTrabajadores, getTrabajadorByDNI, createTrabajador, updateTrabajador, deleteTrabajador };

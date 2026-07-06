const Campana = require('../models/Campana');

const getCampanas = async (req, res) => {
  try {
    const campanas = await Campana.find();
    res.json(campanas);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const createCampana = async (req, res) => {
  try {
    const nuevaCampana = new Campana(req.body);
    await nuevaCampana.save();
    res.status(201).json({ message: 'Campaña creada exitosamente', campana: nuevaCampana });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const updateCampana = async (req, res) => {
  try {
    const campana = await Campana.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!campana) {
      return res.status(404).json({ message: 'Campaña no encontrada' });
    }
    res.json({ message: 'Campaña actualizada exitosamente', campana });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const deleteCampana = async (req, res) => {
  try {
    const campana = await Campana.findByIdAndDelete(req.params.id);
    if (!campana) {
      return res.status(404).json({ message: 'Campaña no encontrada' });
    }
    res.json({ message: 'Campaña eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

module.exports = { getCampanas, createCampana, updateCampana, deleteCampana };

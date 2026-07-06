const express = require('express');
const { registerAsistencia, getAsistencias, updateAsistencia, deleteAsistencia } = require('../controllers/asistenciaController');
const router = express.Router();

router.post('/register', registerAsistencia);
router.get('/report', getAsistencias);
router.put('/:id', updateAsistencia);
router.delete('/:id', deleteAsistencia);

module.exports = router;

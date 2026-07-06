const express = require('express');
const { getTrabajadores, getTrabajadorByDNI, createTrabajador, updateTrabajador, deleteTrabajador } = require('../controllers/trabajadorController');
const router = express.Router();

router.get('/', getTrabajadores);
router.get('/dni/:dni', getTrabajadorByDNI);
router.post('/', createTrabajador);
router.put('/:id', updateTrabajador);
router.delete('/:id', deleteTrabajador);

module.exports = router;

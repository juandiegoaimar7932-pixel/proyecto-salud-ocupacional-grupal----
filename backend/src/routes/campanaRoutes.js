const express = require('express');
const { getCampanas, createCampana, updateCampana, deleteCampana } = require('../controllers/campanaController');
const router = express.Router();

router.get('/', getCampanas);
router.post('/', createCampana);
router.put('/:id', updateCampana);
router.delete('/:id', deleteCampana);

module.exports = router;

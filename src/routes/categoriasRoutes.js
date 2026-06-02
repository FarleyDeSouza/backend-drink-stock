/**
 * src/routes/categoriasRoutes.js
 */

const express = require('express');
const categoriasController = require('../controllers/categoriasController');
const { isGerente } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', categoriasController.getAll);
router.get('/:id', categoriasController.getById);
router.post('/', isGerente, categoriasController.create);
router.put('/:id', isGerente, categoriasController.update);
router.delete('/:id', isGerente, categoriasController.remove);

module.exports = router;

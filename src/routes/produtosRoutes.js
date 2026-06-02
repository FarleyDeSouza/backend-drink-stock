const express = require('express');
const produtosController = require('../controllers/produtosController');
const { isGerente } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', produtosController.getAll);
router.get('/:id', produtosController.getById);
router.post('/', isGerente, produtosController.create);
router.put('/:id', isGerente, produtosController.update);
router.delete('/:id', isGerente, produtosController.remove);

module.exports = router;

const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: { movimentacoes: [] } });
});

router.post('/', (req, res) => {
  res.status(201).json({ success: true, data: { movimentacao: {} } });
});

module.exports = router;

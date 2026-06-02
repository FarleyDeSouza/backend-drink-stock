const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: { vendas: [] } });
});

router.post('/', (req, res) => {
  res.status(201).json({ success: true, data: { venda: {} } });
});

module.exports = router;

const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: { clientes: [] } });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, data: { cliente: null } });
});

router.post('/', (req, res) => {
  res.status(201).json({ success: true, data: { cliente: {} } });
});

router.put('/:id', (req, res) => {
  res.json({ success: true, data: { cliente: {} } });
});

router.delete('/:id', (req, res) => {
  res.json({ success: true, message: 'Deletado' });
});

module.exports = router;

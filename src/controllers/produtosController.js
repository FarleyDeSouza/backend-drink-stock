/**
 * src/controllers/produtosController.js - STUB
 * Controlador de produtos (a ser implementado completamente)
 */

const db = require('../database/connection');

const getAll = async (req, res, next) => {
  try {
    const result = await db.query(`
      SELECT p.*, c.nome as categoria_nome
      FROM produtos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.ativo = true
      ORDER BY p.nome ASC
    `);
    res.json({ success: true, data: { produtos: result.rows } });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await db.query(`
      SELECT p.*, c.nome as categoria_nome
      FROM produtos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    
    res.json({ success: true, data: { produto: result.rows[0] } });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const { nome, marca, volume, preco, quantidade, categoria_id } = req.body;

    if (!nome || !preco) {
      return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
    }

    const result = await db.query(
      `INSERT INTO produtos (nome, marca, volume, preco, quantidade, categoria_id) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [nome, marca, volume, preco, quantidade || 0, categoria_id || null]
    );

    res.status(201).json({ success: true, data: { produto: result.rows[0] } });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nome, marca, volume, preco, quantidade, categoria_id } = req.body;

    const result = await db.query(
      `UPDATE produtos 
       SET nome = COALESCE($1, nome),
           marca = COALESCE($2, marca),
           volume = COALESCE($3, volume),
           preco = COALESCE($4, preco),
           quantidade = COALESCE($5, quantidade),
           categoria_id = COALESCE($6, categoria_id),
           atualizado_em = NOW()
       WHERE id = $7 RETURNING *`,
      [nome, marca, volume, preco, quantidade, categoria_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    res.json({ success: true, data: { produto: result.rows[0] } });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'DELETE FROM produtos WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    res.json({ success: true, message: 'Produto deletado com sucesso' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, remove };

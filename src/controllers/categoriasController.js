/**
 * src/controllers/categoriasController.js
 * Controlador de categorias
 */

const db = require('../database/connection');

const getAll = async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT * FROM categorias WHERE ativo = true ORDER BY nome ASC'
    );
    res.json({ success: true, data: { categorias: result.rows } });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM categorias WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    
    res.json({ success: true, data: { categoria: result.rows[0] } });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const { nome, descricao } = req.body;

    if (!nome) {
      return res.status(400).json({ error: 'Nome é obrigatório' });
    }

    const result = await db.query(
      'INSERT INTO categorias (nome, descricao) VALUES ($1, $2) RETURNING *',
      [nome, descricao || null]
    );

    res.status(201).json({ success: true, data: { categoria: result.rows[0] } });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nome, descricao } = req.body;

    const result = await db.query(
      'UPDATE categorias SET nome = COALESCE($1, nome), descricao = COALESCE($2, descricao), atualizado_em = NOW() WHERE id = $3 RETURNING *',
      [nome, descricao, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }

    res.json({ success: true, data: { categoria: result.rows[0] } });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar se há produtos associados
    const produtos = await db.query(
      'SELECT COUNT(*) FROM produtos WHERE categoria_id = $1',
      [id]
    );

    if (parseInt(produtos.rows[0].count) > 0) {
      return res.status(400).json({
        error: 'Não é possível deletar',
        message: 'Existem produtos associados a esta categoria'
      });
    }

    const result = await db.query(
      'DELETE FROM categorias WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }

    res.json({ success: true, message: 'Categoria deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, remove };

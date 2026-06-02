/**
 * src/controllers/authController.js
 * Controlador de autenticação - Login, Register, Refresh Token
 */

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../database/connection');

/**
 * Realiza o login do usuário
 * POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, senha } = req.body;

    // Validar entrada
    if (!email || !senha) {
      return res.status(400).json({
        error: 'Validação falhou',
        message: 'Email e senha são obrigatórios'
      });
    }

    // Buscar usuário
    const result = await db.query(
      'SELECT * FROM usuarios WHERE email = $1 AND ativo = true',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        error: 'Falha na autenticação',
        message: 'Email ou senha inválidos'
      });
    }

    const usuario = result.rows[0];

    // Validar senha
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({
        error: 'Falha na autenticação',
        message: 'Email ou senha inválidos'
      });
    }

    // Gerar JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        nome: usuario.nome,
        perfil: usuario.perfil
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      data: {
        token,
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          perfil: usuario.perfil
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Registra novo usuário (apenas pela interface admin)
 * POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { nome, email, senha, perfil } = req.body;

    // Validações
    if (!nome || !email || !senha || !perfil) {
      return res.status(400).json({
        error: 'Validação falhou',
        message: 'Todos os campos são obrigatórios'
      });
    }

    if (senha.length < 6) {
      return res.status(400).json({
        error: 'Validação falhou',
        message: 'Senha deve ter no mínimo 6 caracteres'
      });
    }

    if (!['Gerente', 'Caixa'].includes(perfil)) {
      return res.status(400).json({
        error: 'Validação falhou',
        message: 'Perfil inválido'
      });
    }

    // Verificar email duplicado
    const existingUser = await db.query(
      'SELECT id FROM usuarios WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        error: 'Registro duplicado',
        message: 'Este email já está cadastrado'
      });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Inserir usuário
    const result = await db.query(
      'INSERT INTO usuarios (nome, email, senha, perfil) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, perfil',
      [nome, email, senhaHash, perfil]
    );

    const usuario = result.rows[0];

    res.status(201).json({
      success: true,
      message: 'Usuário registrado com sucesso',
      data: { usuario }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Refresh do token JWT
 * POST /api/auth/refresh
 */
const refresh = async (req, res, next) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        error: 'Validação falhou',
        message: 'Token é obrigatório'
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET, {
        ignoreExpiration: true
      });

      const novoToken = jwt.sign(
        {
          id: decoded.id,
          email: decoded.email,
          nome: decoded.nome,
          perfil: decoded.perfil
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
      );

      res.json({
        success: true,
        message: 'Token renovado com sucesso',
        data: { token: novoToken }
      });
    } catch (error) {
      return res.status(401).json({
        error: 'Token inválido',
        message: 'Não foi possível renovar o token'
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * Obtém dados do usuário logado
 * GET /api/auth/me
 */
const getMe = async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT id, nome, email, perfil, criado_em FROM usuarios WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Não encontrado',
        message: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      data: { usuario: result.rows[0] }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  register,
  refresh,
  getMe
};

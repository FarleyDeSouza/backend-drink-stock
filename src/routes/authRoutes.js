/**
 * src/routes/authRoutes.js
 * Rotas de autenticação
 */

const express = require('express');
const authController = require('../controllers/authController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * POST /api/auth/login
 * Realiza login do usuário
 */
router.post('/login', authController.login);

/**
 * POST /api/auth/register
 * Registra novo usuário
 */
router.post('/register', authController.register);

/**
 * POST /api/auth/refresh
 * Renova token JWT
 */
router.post('/refresh', authController.refresh);

/**
 * GET /api/auth/me
 * Obtém dados do usuário logado
 */
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;

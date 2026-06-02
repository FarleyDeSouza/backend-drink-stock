/**
 * src/middleware/authMiddleware.js
 * Middleware para verificar autenticação JWT
 */

const jwt = require('jsonwebtoken');

/**
 * Middleware que valida token JWT
 * Adiciona dados do usuário ao req.user
 */
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Token não fornecido',
        message: 'Use Authorization: Bearer <token>'
      });
    }

    const token = authHeader.substring(7); // Remove "Bearer "

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        error: 'Token expirado',
        message: 'Faça login novamente'
      });
    }

    return res.status(401).json({
      error: 'Token inválido',
      message: 'Token não pôde ser verificado'
    });
  }
};

/**
 * Middleware que verifica se o usuário é gerente
 */
const isGerente = (req, res, next) => {
  if (req.user?.perfil !== 'Gerente') {
    return res.status(403).json({
      error: 'Acesso negado',
      message: 'Apenas gerentes têm acesso a este recurso'
    });
  }
  next();
};

/**
 * Middleware que verifica se o usuário é o dono do recurso
 */
const isOwner = (resourceUserId) => {
  return (req, res, next) => {
    if (req.user?.id !== resourceUserId && req.user?.perfil !== 'Gerente') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para acessar este recurso'
      });
    }
    next();
  };
};

module.exports = {
  authMiddleware,
  isGerente,
  isOwner
};

/**
 * src/middleware/errorHandler.js
 * Middleware centralizado para tratamento de erros
 */

const errorHandler = (err, req, res, next) => {
  console.error('❌ Erro:', err);

  // Erro de validação
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Erro de validação',
      details: err.details || err.message
    });
  }

  // Erro de banco de dados
  if (err.code === '23505') { // Violação de única chave
    return res.status(409).json({
      error: 'Registro duplicado',
      message: 'Este registro já existe no banco de dados'
    });
  }

  if (err.code === '23503') { // Violação de chave estrangeira
    return res.status(400).json({
      error: 'Erro de relacionamento',
      message: 'Não é possível performar esta operação devido a relacionamentos'
    });
  }

  // Erro padrão
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erro interno do servidor';

  res.status(statusCode).json({
    error: err.name || 'Erro',
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;

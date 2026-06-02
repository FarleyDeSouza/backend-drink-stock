/**
 * src/server.js
 * Arquivo principal do servidor Express
 * Configura middleware, rotas e inicia o servidor
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const db = require('./database/connection');
const errorHandler = require('./middleware/errorHandler');

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const categoriasRoutes = require('./routes/categoriasRoutes');
const produtosRoutes = require('./routes/produtosRoutes');
const clientesRoutes = require('./routes/clientesRoutes');
const vendasRoutes = require('./routes/vendasRoutes');
const movimentacoesRoutes = require('./routes/movimentacoesRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const relatoriosRoutes = require('./routes/relatoriosRoutes');

const app = express();

// ─────────────────────────────────────────────
// ▶ MIDDLEWARE GLOBAL
// ─────────────────────────────────────────────

// Segurança
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true
}));

// Parsing JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ─────────────────────────────────────────────
// ▶ ROTAS DA API
// ─────────────────────────────────────────────

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Autenticação (sem proteção)
app.use('/api/auth', authRoutes);

// Demais rotas (com proteção JWT)
const authMiddleware = require('./middleware/authMiddleware');
app.use('/api/categorias', authMiddleware, categoriasRoutes);
app.use('/api/produtos', authMiddleware, produtosRoutes);
app.use('/api/clientes', authMiddleware, clientesRoutes);
app.use('/api/vendas', authMiddleware, vendasRoutes);
app.use('/api/movimentacoes', authMiddleware, movimentacoesRoutes);
app.use('/api/usuarios', authMiddleware, usuariosRoutes);
app.use('/api/relatorios', authMiddleware, relatoriosRoutes);

// ─────────────────────────────────────────────
// ▶ 404 - Rota não encontrada
// ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,
    method: req.method
  });
});

// ─────────────────────────────────────────────
// ▶ TRATAMENTO DE ERROS
// ─────────────────────────────────────────────
app.use(errorHandler);

// ─────────────────────────────────────────────
// ▶ INICIAR SERVIDOR
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Testar conexão com banco de dados
    await db.query('SELECT NOW()');
    console.log('✅ Conexão com banco de dados estabelecida');

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════╗
║       🍹 DRINK STOCK API BACKEND 🍹       ║
╠════════════════════════════════════════════╣
║ Status:    Rodando                         ║
║ Porta:     ${PORT}                             ║
║ Ambiente:  ${process.env.NODE_ENV}                      ║
║ URL:       http://localhost:${PORT}              ║
║ Health:    http://localhost:${PORT}/health     ║
╚════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error.message);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM recebido. Fechando servidor...');
  process.exit(0);
});

startServer();

module.exports = app;

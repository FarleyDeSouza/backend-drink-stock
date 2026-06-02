/**
 * src/database/init.sql
 * Script para inicializar o banco de dados com todas as tabelas
 * Execute com: psql -U postgres -d drink_stock -f init.sql
 */

-- ════════════════════════════════════════════════════════════════════
-- 1. CRIAR TABELAS
-- ════════════════════════════════════════════════════════════════════

-- Tabela: usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  senha VARCHAR(255) NOT NULL,
  perfil VARCHAR(50) NOT NULL CHECK (perfil IN ('Gerente', 'Caixa')),
  ativo BOOLEAN DEFAULT TRUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: categorias
CREATE TABLE IF NOT EXISTS categorias (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL UNIQUE,
  descricao TEXT,
  ativo BOOLEAN DEFAULT TRUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: produtos
CREATE TABLE IF NOT EXISTS produtos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  marca VARCHAR(255),
  volume VARCHAR(50),
  preco DECIMAL(10, 2) NOT NULL CHECK (preco >= 0),
  quantidade INT DEFAULT 0 CHECK (quantidade >= 0),
  categoria_id INT NOT NULL,
  ativo BOOLEAN DEFAULT TRUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE CASCADE
);

-- Tabela: clientes
CREATE TABLE IF NOT EXISTS clientes (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  telefone VARCHAR(20),
  ativo BOOLEAN DEFAULT TRUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: vendas
CREATE TABLE IF NOT EXISTS vendas (
  id SERIAL PRIMARY KEY,
  produto_id INT NOT NULL,
  quantidade INT NOT NULL CHECK (quantidade > 0),
  preco DECIMAL(10, 2) NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  data_venda DATE NOT NULL,
  usuario_id INT NOT NULL,
  observacao TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (produto_id) REFERENCES produtos(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabela: movimentacoes_estoque
CREATE TABLE IF NOT EXISTS movimentacoes_estoque (
  id SERIAL PRIMARY KEY,
  produto_id INT NOT NULL,
  tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('Entrada', 'Saída')),
  quantidade INT NOT NULL CHECK (quantidade > 0),
  data_movimentacao DATE NOT NULL,
  observacao TEXT,
  usuario_id INT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (produto_id) REFERENCES produtos(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- ════════════════════════════════════════════════════════════════════
-- 2. CRIAR ÍNDICES
-- ════════════════════════════════════════════════════════════════════

CREATE INDEX idx_produtos_categoria ON produtos(categoria_id);
CREATE INDEX idx_vendas_produto ON vendas(produto_id);
CREATE INDEX idx_vendas_usuario ON vendas(usuario_id);
CREATE INDEX idx_vendas_data ON vendas(data_venda);
CREATE INDEX idx_movimentacoes_produto ON movimentacoes_estoque(produto_id);
CREATE INDEX idx_movimentacoes_usuario ON movimentacoes_estoque(usuario_id);
CREATE INDEX idx_movimentacoes_data ON movimentacoes_estoque(data_movimentacao);

-- ════════════════════════════════════════════════════════════════════
-- 3. INSERIR DADOS PADRÃO
-- ════════════════════════════════════════════════════════════════════

-- Usuários padrão (senhas serão hash em produção)
INSERT INTO usuarios (nome, email, perfil) VALUES
('Gerente HT', 'gerente@htbebidas.com', 'Gerente'),
('Caixa HT', 'caixa@htbebidas.com', 'Caixa')
ON CONFLICT DO NOTHING;

-- Categorias padrão
INSERT INTO categorias (nome, descricao) VALUES
('Cervejas', 'Bebidas de cevada'),
('Refrigerantes', 'Bebidas gaseificadas'),
('Sucos', 'Bebidas de fruta natural')
ON CONFLICT DO NOTHING;

-- ════════════════════════════════════════════════════════════════════
-- CONCLUÍDO
-- ════════════════════════════════════════════════════════════════════

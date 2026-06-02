# 🍹 Drink Stock Backend

> **API REST para o Sistema Drink Stock - Gestão de Estoque e Vendas**

Backend robusto desenvolvido com **Node.js, Express e PostgreSQL** para suportar a aplicação frontend do Drink Stock.

## 🚀 Stack Tecnológico

| Tecnologia | Versão | Uso |
|---|---|---|
| **Node.js** | 16+ | Runtime JavaScript |
| **Express** | 4.18+ | Framework web |
| **PostgreSQL** | 12+ | Banco de dados relacional |
| **JWT** | 9.0+ | Autenticação |
| **bcrypt** | 5.1+ | Criptografia de senhas |
| **CORS** | 2.8+ | Acesso cross-origin |
| **Helmet** | 7.0+ | Segurança HTTP |

## 📦 Instalação

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn
- PostgreSQL 12+ instalado e rodando

### Passos

1. **Clone e navegue para o backend:**
```bash
cd backend
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure o arquivo `.env`:**
```bash
cp .env.example .env
# Edite .env com suas credenciais do PostgreSQL
```

4. **Crie o banco de dados:**
```bash
createdb drink_stock
psql -U postgres -d drink_stock -f src/database/init.sql
```

5. **Inicie o servidor:**
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:5000`

## 🔧 Configuração do Banco de Dados

### Criar banco de dados manualmente:

```sql
CREATE DATABASE drink_stock;
\c drink_stock;
\i src/database/init.sql
```

### Tabelas criadas:
- `usuarios` — Usuários do sistema
- `categorias` — Categorias de bebidas
- `produtos` — Produtos (bebidas)
- `clientes` — Clientes
- `vendas` — Histórico de vendas
- `movimentacoes_estoque` — Entrada/saída de estoque

## 📚 Documentação da API

### Endpoints Principais

#### **Autenticação**

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "gerente@htbebidas.com",
  "senha": "senha123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "usuario": {
      "id": 1,
      "nome": "Gerente HT",
      "email": "gerente@htbebidas.com",
      "perfil": "Gerente"
    }
  }
}
```

#### **Categorias**

```http
GET /api/categorias
Authorization: Bearer <token>
```

```http
POST /api/categorias
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "Cervejas",
  "descricao": "Bebidas de cevada"
}
```

#### **Produtos**

```http
GET /api/produtos
Authorization: Bearer <token>
```

```http
GET /api/produtos/:id
POST /api/produtos
PUT /api/produtos/:id
DELETE /api/produtos/:id
```

#### **Vendas**

```http
GET /api/vendas
POST /api/vendas
```

#### **Relatórios**

```http
GET /api/relatorios
Authorization: Bearer <token>
```

## 🔐 Autenticação JWT

Toda requisição (exceto login e register) deve incluir o header:

```
Authorization: Bearer <seu-token-jwt>
```

**Token expira em:** 7 dias (configurável via `.env`)

## 📂 Estrutura do Projeto

```
backend/
├── src/
│   ├── server.js                 # Arquivo principal
│   ├── database/
│   │   ├── connection.js         # Pool de conexão PostgreSQL
│   │   └── init.sql              # Script de inicialização
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── categoriasController.js
│   │   ├── produtosController.js
│   │   └── ...
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── categoriasRoutes.js
│   │   └── ...
│   ├── middleware/
│   │   ├── authMiddleware.js     # Verificação JWT
│   │   └── errorHandler.js       # Tratamento de erros
│   └── utils/
│       └── validators.js
├── .env.example                  # Variáveis de exemplo
├── package.json
└── README.md
```

## 🛠️ Scripts NPM

```bash
# Inicia o servidor
npm start

# Inicia com nodemon (auto-reload)
npm run dev

# Executa testes
npm test

# Executa migrações do banco
npm run migrate
```

## 🧪 Testando a API

### Com cURL:

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"gerente@htbebidas.com","senha":"senha123"}'

# Listar categorias (com token)
curl -X GET http://localhost:5000/api/categorias \
  -H "Authorization: Bearer <seu-token>"
```

### Com Postman:
1. Importe o arquivo `postman-collection.json` (em desenvolvimento)
2. Configure a variável `{{token}}` com seu JWT
3. Execute as requisições

## ⚙️ Variáveis de Ambiente

| Variável | Descrição | Padrão |
|---|---|---|
| `NODE_ENV` | Ambiente (development/production) | development |
| `PORT` | Porta do servidor | 5000 |
| `DB_HOST` | Host PostgreSQL | localhost |
| `DB_PORT` | Porta PostgreSQL | 5432 |
| `DB_NAME` | Nome do banco | drink_stock |
| `DB_USER` | Usuário PostgreSQL | postgres |
| `DB_PASSWORD` | Senha PostgreSQL | password123 |
| `JWT_SECRET` | Chave secreta JWT | - |
| `JWT_EXPIRE` | Validade do token | 7d |
| `CORS_ORIGIN` | Origens CORS permitidas | - |

## 🐛 Troubleshooting

### Erro: "connection refused"
```bash
# Verificar se PostgreSQL está rodando
psql -U postgres -c "SELECT version();"
```

### Erro: "database does not exist"
```bash
# Criar banco de dados
createdb drink_stock
psql -U postgres -d drink_stock -f src/database/init.sql
```

### Erro: "JWT_SECRET not set"
Certifi que o arquivo `.env` existe e tem `JWT_SECRET` configurado

## 📋 Status da Implementação

| Módulo | Status | Descrição |
|---|---|---|
| Autenticação JWT | ✅ | Login, register, refresh, ME |
| Categorias | ✅ | CRUD completo com validação |
| Produtos | ✅ | CRUD com categoria |
| Clientes | ⏳ | Stub (em desenvolvimento) |
| Vendas | ⏳ | Stub (em desenvolvimento) |
| Movimentações | ⏳ | Stub (em desenvolvimento) |
| Usuários | ⏳ | Stub (em desenvolvimento) |
| Relatórios | ⏳ | Stub (em desenvolvimento) |

## 🚀 Próximas Melhorias

- [ ] Implementar todos os controllers CRUD
- [ ] Adicionar validações com express-validator
- [ ] Implementar testes unitários com Jest
- [ ] Adicionar documentação Swagger/OpenAPI
- [ ] Implementar rate limiting
- [ ] Adicionar logs estruturados
- [ ] Implementar caching com Redis
- [ ] Adicionar CI/CD com GitHub Actions
- [ ] Deploy em produção (Heroku, AWS, Azure)

## 📧 Suporte

Para dúvidas ou reportar bugs, abra uma issue no repositório Git.

---

**Desenvolvido para PUC Minas - Análise e Desenvolvimento de Sistemas** 🎓

# Product Management Backend

Backend em microsservicos para gestao de identidade, catalogo, comercial, cliente, pedidos, workflow e integracao.

## Stack

- Node.js 20+
- TypeScript
- NestJS
- Prisma
- PostgreSQL
- Docker Compose
- Vitest
- Pino + Loki + Grafana

## Estrutura do Repositorio

- `shared/`: biblioteca comum (seguranca, logging, utilitarios)
- `identity-svc/`: autenticacao e emissao de JWT
- `catalog-svc/`: produtos e catalogo
- `commercial-svc/`: listas de preco
- `customer-svc/`: cadastro de empresas clientes
- `order-svc/`: pedidos e tracking (inclui SSE)
- `workflow-svc/`: workflows de aprovacao
- `integration-svc/`: outbox e processamento de integracao
- `db/seeds/`: seeds SQL para popular os bancos
- `docs/`: documentacao operacional e arquitetura

## Documentacao

- Arquitetura: `docs/ARQUITETURA.md`
- Guia de execucao: `docs/COMO-RODAR-BACKEND.md`
- Tutorial de testes de endpoints/bancos: `docs/TUTORIAL-TESTE-ENDPOINTS-E-BANCOS.md`

## Pre-requisitos

- Docker e Docker Compose
- Node.js 20+
- npm

## Configuracao de Ambiente

Crie um arquivo `.env` na raiz com:

```env
PG_DUMMY_ENV_PASSWORD=admin
JWT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----...-----END PRIVATE KEY-----"
JWT_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----...-----END PUBLIC KEY-----"
GPS_SIMULATION_INTERVAL_MS=30000
```

Observacao:

- `JWT_PRIVATE_KEY` e `JWT_PUBLIC_KEY` devem ser um par RSA valido para assinatura/validacao RS256.

## Como Rodar

1. Instalar dependencias:

```bash
npm install
```

2. Subir stack completa (Postgres + microsservicos + Loki + Grafana):

```bash
docker compose up -d --build
```

3. Verificar status:

```bash
docker compose ps
```

4. Popular bancos com seeds:

```bash
./db/seeds/run_all_seeds.sh
```

## Portas dos Servicos

- `identity-svc`: `http://localhost:3001`
- `catalog-svc`: `http://localhost:3002`
- `commercial-svc`: `http://localhost:3003`
- `customer-svc`: `http://localhost:3004`
- `order-svc`: `http://localhost:3005`
- `workflow-svc`: `http://localhost:3006`
- `integration-svc`: `http://localhost:3007`

Swagger:

- cada servico expõe docs em `/api/docs`
- exemplo: `http://localhost:3001/api/docs`

## Observabilidade

Grafana por servico:

- `http://localhost:4001` a `http://localhost:4007`
- usuario: `admin`
- senha: `admin`

## Scripts Principais

Na raiz do monorepo:

```bash
npm run build
npm run test
npm run lint
```

Por workspace (exemplo):

```bash
npm run test -w @product-mgmt/order-svc
npm run build -w @product-mgmt/catalog-svc
```

## Execucao Local (sem Docker para app)

1. Build dos workspaces:

```bash
npm run build
```

2. Subir servicos compilados (`dist/main.js`) em terminais separados.

Exemplo:

```bash
node identity-svc/dist/main.js
node catalog-svc/dist/main.js
```

## Testes

Executar todos os testes:

```bash
npx vitest run
```

Com cobertura:

```bash
npx vitest run --coverage --coverage.reporter=text-summary --coverage.reporter=json-summary
```

## Encerramento da Stack

```bash
docker compose down
```

Para remover volumes e limpar dados:

```bash
docker compose down -v
```

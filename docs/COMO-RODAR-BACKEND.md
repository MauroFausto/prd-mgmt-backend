# Como Rodar o Backend (BE)

Este guia lista comandos para executar, gerenciar com Docker, depurar e acompanhar logs em tempo real dos microsservicos.

## 1) Pre-requisitos

- Docker e Docker Compose instalados
- Node.js 20+ e npm
- Arquivo `.env` com pelo menos:
  - `PG_DUMMY_ENV_PASSWORD`
  - `JWT_PRIVATE_KEY`
  - `JWT_PUBLIC_KEY`
  - `GPS_SIMULATION_INTERVAL_MS` (opcional)

## 2) Instalar dependencias

No diretorio `BE`:

```bash
npm install
```

## 3) Rodar com Docker Compose

### 3.1 Subir stack completa (DB + microsservicos + Loki + Grafana)

```bash
docker --log-level=debug compose up -d --build
```

### 3.2 Ver status dos containers

```bash
docker compose ps
```

### 3.3 Acompanhar logs em tempo real (modo verboso operacional)

Todos os servicos:

```bash
docker compose logs -f --tail=200
```

Apenas microsservicos:

```bash
docker compose logs -f --tail=200 identity-svc catalog-svc commercial-svc customer-svc order-svc workflow-svc integration-svc
```

Apenas um servico (exemplo `order-svc`):

```bash
docker compose logs -f --tail=200 order-svc
```

### 3.4 Reiniciar um servico especifico

```bash
docker compose restart order-svc
```

### 3.5 Parar stack mantendo volumes

```bash
docker compose down
```

### 3.6 Parar stack removendo volumes (limpa dados locais)

```bash
docker compose down -v
```

## 4) Popular bancos com seeds SQL

Com Postgres em execucao:

```bash
./db/seeds/run_all_seeds.sh
```

Se precisar sobrescrever host/porta/usuario:

```bash
PGHOST=localhost PGPORT=5432 PGUSER=admin PGPASSWORD=admin ./db/seeds/run_all_seeds.sh
```

## 5) Rodar local (sem Docker para app)

### 5.1 Build de todos os workspaces

```bash
npm run build
```

### 5.2 Subir cada microsservico manualmente

Em terminais separados, a partir da raiz `BE`:

```bash
node identity-svc/dist/main.js
node catalog-svc/dist/main.js
node commercial-svc/dist/main.js
node customer-svc/dist/main.js
node order-svc/dist/main.js
node workflow-svc/dist/main.js
node integration-svc/dist/main.js
```

## 6) Depuracao (debug)

### 6.1 Subir um microsservico com inspector do Node

Exemplo para `order-svc`:

```bash
node --inspect=0.0.0.0:9229 order-svc/dist/main.js
```

Pausar no primeiro statement:

```bash
node --inspect-brk=0.0.0.0:9229 order-svc/dist/main.js
```

### 6.2 Rodar varios servicos com portas de debug diferentes

```bash
node --inspect=0.0.0.0:9231 identity-svc/dist/main.js
node --inspect=0.0.0.0:9232 catalog-svc/dist/main.js
node --inspect=0.0.0.0:9233 commercial-svc/dist/main.js
node --inspect=0.0.0.0:9234 customer-svc/dist/main.js
node --inspect=0.0.0.0:9235 order-svc/dist/main.js
node --inspect=0.0.0.0:9236 workflow-svc/dist/main.js
node --inspect=0.0.0.0:9237 integration-svc/dist/main.js
```

## 7) Modo verboso para acompanhamento em tempo real

### 7.1 Aumentar nivel de log (Pino)

Exemplo local:

```bash
LOG_LEVEL=debug SERVICE_NAME=order-svc node order-svc/dist/main.js
```

Exemplo em Docker Compose (temporario no shell):

```bash
LOG_LEVEL=debug docker compose up -d --build order-svc
docker compose logs -f --tail=200 order-svc
```

### 7.2 Filtrar logs por servico no terminal

```bash
docker compose logs -f --tail=200 | grep "\"serviceName\":\"order-svc\""
```

## 8) Grafana e Loki por microsservico

Cada microsservico possui uma instancia dedicada:

- identity: `http://localhost:4001`
- catalog: `http://localhost:4002`
- commercial: `http://localhost:4003`
- customer: `http://localhost:4004`
- order: `http://localhost:4005`
- workflow: `http://localhost:4006`
- integration: `http://localhost:4007`

Credenciais padrao (compose):

- usuario: `admin`
- senha: `admin`

## 9) Comandos rapidos de operacao

Rebuild e restart completo:

```bash
docker compose down
docker compose up -d --build
docker compose logs -f --tail=200
```

Executar testes:

```bash
npx vitest run
```

Executar testes com cobertura:

```bash
npx vitest run --coverage --coverage.reporter=text-summary --coverage.reporter=json-summary
```

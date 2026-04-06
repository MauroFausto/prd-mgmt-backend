# Tutorial de Teste de Endpoints e Acesso aos Bancos

Este guia cobre:

1. subir infraestrutura e microsservicos;
2. testar endpoints implementados;
3. logar no banco de cada microsservico.

## 1) Pre-requisitos

- Docker + plugin `docker compose`;
- Node.js 20+ e npm;
- pasta de trabalho: `src/BE`.

```bash
cd "/home/mauro/development/interviews/projects/product-mgmt-svc/src/BE"
```

## 2) Subir PostgreSQL e microsservicos

Crie variavel para senha do postgres:

```bash
export PG_DUMMY_ENV_PASSWORD=postgres
```

Suba somente banco:

```bash
docker compose up -d postgres
```

Depois suba todos os microsservicos:

```bash
docker compose up -d identity-svc catalog-svc commercial-svc customer-svc order-svc workflow-svc integration-svc
```

Verifique status:

```bash
docker compose ps
```

## 3) Executar migrations/schema por microsservico

Atualmente os `schema.prisma` ja estao definidos. Para provisionar o schema no banco, rode:

```bash
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/identity_db npx prisma db push --schema identity-svc/prisma/schema.prisma
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/catalog_db npx prisma db push --schema catalog-svc/prisma/schema.prisma
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/commercial_db npx prisma db push --schema commercial-svc/prisma/schema.prisma
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/customer_db npx prisma db push --schema customer-svc/prisma/schema.prisma
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/order_db npx prisma db push --schema order-svc/prisma/schema.prisma
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/workflow_db npx prisma db push --schema workflow-svc/prisma/schema.prisma
DATABASE_URL=postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/integration_db npx prisma db push --schema integration-svc/prisma/schema.prisma
```

## 4) Testar endpoints implementados

### 4.1 identity-svc

```bash
curl -X POST "http://localhost:3001/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@acme.com","password":"pass"}'
```

### 4.2 catalog-svc

```bash
curl -X POST "http://localhost:3002/api/products" \
  -H "Content-Type: application/json" \
  -d '{"code":"P-100","name":"Keyboard","familyId":"family-1","categoryId":"category-1","brandId":"brand-1"}'
```

### 4.3 commercial-svc

```bash
curl -X POST "http://localhost:3003/api/price-lists" \
  -H "Content-Type: application/json" \
  -d '{"companyId":"company-1","code":"PL-2026","currencyCode":"BRL"}'
```

### 4.4 customer-svc

```bash
curl -X POST "http://localhost:3004/api/customer-account-requests" \
  -H "Content-Type: application/json" \
  -d '{"tenantId":"tenant-1","legalName":"ACME LTDA","taxId":"12345678000100"}'
```

### 4.5 order-svc

Criar pedido:

```bash
curl -X POST "http://localhost:3005/api/orders" \
  -H "Content-Type: application/json" \
  -d '{"orderNumber":"ORD-1000","companyId":"company-1","createdByUserId":"user-1","deliveryAddressId":"addr-1"}'
```

Consultar tracking:

```bash
curl "http://localhost:3005/api/orders/ORD-1000/tracking"
```

Tracking GPS mockado em tempo real (SSE):

```bash
curl -N "http://localhost:3005/api/orders/ORD-1000/shipment/live"
```

### 4.6 workflow-svc

```bash
curl -X POST "http://localhost:3006/api/workflows" \
  -H "Content-Type: application/json" \
  -d '{"productId":"product-1","workflowType":"PRODUCT_REVIEW"}'
```

### 4.7 integration-svc

```bash
curl -X POST "http://localhost:3007/api/outbox" \
  -H "Content-Type: application/json" \
  -d '{"eventType":"OrderPlaced","payload":{"orderId":"order-1"}}'
```

## 5) Login no banco de cada microsservico

### Opcao A: via cliente psql em container temporario

```bash
docker run --rm -it --network host postgres:16-alpine \
  psql "postgresql://admin:${PG_DUMMY_ENV_PASSWORD}@localhost:5432/identity_db"
```

Troque o nome do banco para cada contexto:

- `identity_db`
- `catalog_db`
- `commercial_db`
- `customer_db`
- `order_db`
- `workflow_db`
- `integration_db`

### Opcao B: abrir shell no container postgres e conectar

```bash
docker compose exec postgres sh
psql -U admin -d identity_db
```

Depois altere o banco com:

```sql
\c catalog_db
\c commercial_db
\c customer_db
\c order_db
\c workflow_db
\c integration_db
```

## 6) Consultas rapidas de validacao

Dentro do `psql`, por banco:

```sql
\dt
SELECT NOW();
```

Exemplo no `order_db`:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

## 7) Rodar testes automatizados

```bash
npm test
```

## 8) Encerrar ambiente

```bash
docker compose down
```

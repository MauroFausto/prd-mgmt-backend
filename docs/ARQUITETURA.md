# Arquitetura da Aplicacao

## Visao Geral

Este backend segue uma arquitetura de microsservicos em **Node.js + NestJS + Prisma + PostgreSQL**.
Cada servico possui:

- banco de dados proprio (database por servico)
- API HTTP com Swagger em `/api/docs`
- padrao em camadas (presentation -> application -> domain -> infrastructure)
- observabilidade via Pino + Loki + Grafana

Servicos no repositorio:

- `identity-svc`: autenticacao e emissao de JWT
- `catalog-svc`: produtos e catalogo
- `commercial-svc`: listas de preco e dados comerciais
- `customer-svc`: empresas clientes e enderecos
- `order-svc`: pedidos e rastreamento (inclui SSE)
- `workflow-svc`: workflows de aprovacao
- `integration-svc`: outbox e processamento de integracao
- `shared`: biblioteca comum (seguranca, logging, utilitarios de dominio)

## Diagrama de Alto Nivel

```mermaid
flowchart LR
  Client[Cliente/API Consumer] --> ID[identity-svc :3001]
  Client --> CAT[catalog-svc :3002]
  Client --> COM[commercial-svc :3003]
  Client --> CUS[customer-svc :3004]
  Client --> ORD[order-svc :3005]
  Client --> WFL[workflow-svc :3006]
  Client --> INT[integration-svc :3007]

  ID --> DB1[(identity_db)]
  CAT --> DB2[(catalog_db)]
  COM --> DB3[(commercial_db)]
  CUS --> DB4[(customer_db)]
  ORD --> DB5[(order_db)]
  WFL --> DB6[(workflow_db)]
  INT --> DB7[(integration_db)]

  ID --> L1[Loki + Grafana]
  CAT --> L2[Loki + Grafana]
  COM --> L3[Loki + Grafana]
  CUS --> L4[Loki + Grafana]
  ORD --> L5[Loki + Grafana]
  WFL --> L6[Loki + Grafana]
  INT --> L7[Loki + Grafana]
```

## Padrao Interno de Cada Servico

Estrutura base observada nos servicos:

- `src/presentation`: controllers, guards e interfaces HTTP
- `src/application`: casos de uso
- `src/domain`: entidades e regras de dominio
- `src/infrastructure`: implementacoes de repositorios e acesso a dados

Fluxo tipico de requisicao:

1. `Controller` recebe request HTTP
2. `JwtAuthGuard` valida bearer token (quando endpoint protegido)
3. `UseCase` executa regra de negocio
4. `Repository`/`PrismaClient` persiste ou consulta dados
5. resposta HTTP retorna ao cliente

## Seguranca

- JWT assinado com `RS256` pelo `identity-svc`.
- Servicos protegidos validam token com `JWT_PUBLIC_KEY`.
- `identity-svc` usa `JWT_PRIVATE_KEY` para emitir `accessToken` e `refreshToken`.
- CORS habilitado para `http://localhost:<porta>`.
- Filtro global padroniza erros HTTP (`statusCode`, `message`, `path`, `timestamp`).

## Observabilidade

- Logging HTTP via `nestjs-pino` (modulo `PinoLoggerModule` do pacote `shared`).
- Correlation ID via header `x-correlation-id`.
- Opcional envio de logs para Loki quando `LOKI_URL` estiver configurada.
- Uma stack Loki/Grafana por microsservico no `docker-compose.yml`.

## Bancos de Dados e Fronteiras

O repositorio usa isolamento por contexto:

- `identity_db`: tenants, users, roles, sessoes, auditoria
- `catalog_db`: produtos, SKUs, atributos, canais/publicacao
- `commercial_db`: price lists e estoque consolidado
- `customer_db`: empresas clientes, memberships e enderecos
- `order_db`: pedidos, itens, historico de status e remessas
- `workflow_db`: workflows, etapas e decisoes
- `integration_db`: jobs de integracao e outbox

## Contratos HTTP (resumo)

- `identity-svc`
  - `POST /api/auth/login`
- `catalog-svc`
  - `POST /api/products`
  - `GET /api/products`
  - `GET /api/products/:id`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`
- `commercial-svc`
  - `POST /api/price-lists`
- `customer-svc`
  - `POST /api/customer-account-requests`
- `order-svc`
  - `POST /api/orders`
  - `GET /api/orders`
  - `GET /api/orders/:id`
  - `PUT /api/orders/:id/confirm`
  - `PUT /api/orders/:id/cancel`
  - `GET /api/orders/:id/tracking`
  - `SSE /api/orders/:id/shipment/live`
- `workflow-svc`
  - `POST /api/workflows`
- `integration-svc`
  - `POST /api/outbox`

## Decisoes Arquiteturais Principais

- **Monorepo com npm workspaces** para compartilhar versao e build/test padronizados.
- **Biblioteca `shared`** para evitar duplicacao de seguranca e observabilidade.
- **Prisma por servico** mantendo independência de schema e evolucao de dados.
- **Swagger por servico** para descoberta local de APIs.
- **Outbox no `integration-svc`** como base para integracoes assicronas controladas.

## Riscos e Pontos de Evolucao

- Falta de API Gateway/Service Mesh para roteamento unificado e politicas centralizadas.
- Parte das validacoes de payload ainda esta tipada inline em controllers; evoluir para DTOs + validators.
- Integracao assíncrona ainda inicial (endpoint de outbox existe, mas sem broker/event bus no compose).
- Algumas dependencias entre dominios ainda sao por IDs e convencoes, sem contratos formais entre servicos.

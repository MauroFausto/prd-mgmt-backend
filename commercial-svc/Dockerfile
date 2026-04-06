FROM node:20

WORKDIR /app

COPY package*.json ./
COPY tsconfig.base.json ./
COPY shared ./shared
COPY identity-svc ./identity-svc
COPY catalog-svc ./catalog-svc
COPY commercial-svc ./commercial-svc
COPY customer-svc ./customer-svc
COPY order-svc ./order-svc
COPY workflow-svc ./workflow-svc
COPY integration-svc ./integration-svc

RUN npm ci
RUN npm run build -w @product-mgmt/shared
RUN npm run build -w @product-mgmt/commercial-svc
RUN npx prisma generate --schema commercial-svc/prisma/schema.prisma

CMD ["node", "commercial-svc/dist/main.js"]

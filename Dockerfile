FROM node:24-bookworm-slim AS frontend
WORKDIR /app
COPY mobile/package*.json ./mobile/
RUN npm --prefix mobile ci
COPY mobile ./mobile
COPY shared ./shared
RUN npm --prefix mobile run build:web

FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY --from=frontend /app/mobile/dist-web ./mobile/dist-web

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "start"]

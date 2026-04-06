FROM node:20-alpine AS deps
WORKDIR /usr/src/api
COPY app/api/package*.json ./
RUN npm install --production --legacy-peer-deps

FROM node:20-alpine AS builder
WORKDIR /usr/src/api
COPY --from=deps /usr/src/api/node_modules ./node_modules
COPY app/api/package*.json ./
COPY app/api/src ./src
COPY app/api/storage ./storage
COPY configs ./configs
RUN mkdir -p ./storage/uploads

FROM node:20-alpine AS runtime
WORKDIR /usr/src/api
COPY --from=builder /usr/src/api .
ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "src/server.js"]

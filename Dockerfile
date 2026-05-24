FROM node:22-alpine

RUN addgroup -S app && adduser -S app -G app

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY --chown=app:app . .

RUN mkdir -p /data && chown app:app /data

USER app

ENV NODE_ENV=production \
    PORT=3000 \
    DB_PATH=/data/solitaire.db

EXPOSE 3000

CMD ["node", "server.js"]

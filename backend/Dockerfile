FROM node:22-slim

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

RUN groupadd --gid 10001 testgroup && \
    useradd --no-log-init --uid 10001 --gid testgroup -m testuser

COPY --chown=root:testgroup --chmod=440 server.js .

USER testuser:testgroup

ENV PORT=5000 \
    NODE_ENV=production 

EXPOSE 5000

CMD ["node", "server.js"]

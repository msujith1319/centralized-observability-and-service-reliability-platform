FROM node:22-slim

WORKDIR /app

COPY package.json ./

RUN npm install

RUN groupadd --gid 10001 testgroup && \
    useradd --no-log-init --uid 10001 --gid testgroup -m testuser

COPY . .

RUN chown -R testuser:testgroup /app

USER testuser:testgroup

EXPOSE 5173

CMD ["npm","run","dev","--","--host","0.0.0.0"]


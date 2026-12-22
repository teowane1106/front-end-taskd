# Image de DÉVELOPPEMENT local (docker compose). Le déploiement sur le serveur utilise
# deploy/docker/Dockerfile.frontend, pas ce fichier.
FROM node:24-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

# Adresse de l'API passée par docker compose (args: NEXT_PUBLIC_API_URL).
ARG NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

COPY . .

EXPOSE 3000

CMD ["pnpm", "dev", "-H", "0.0.0.0"]

# Development image. Production images are hardened (distroless/non-root,
# multi-stage, pinned digests) as part of Milestone 10 hardening.
FROM node:20-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json* ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN npm install --workspace=@cybersafe/api --include-workspace-root

WORKDIR /app/apps/api
RUN npx prisma generate

EXPOSE 3000
CMD ["npm", "run", "start:dev"]

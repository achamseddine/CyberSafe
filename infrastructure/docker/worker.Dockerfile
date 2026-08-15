# Development image. Production images are hardened (distroless/non-root,
# multi-stage, pinned digests) as part of Milestone 10 hardening.
FROM node:20-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json* ./
COPY packages ./packages
COPY apps/worker ./apps/worker

RUN npm install --workspace=@cybersafe/worker --include-workspace-root

WORKDIR /app/apps/worker
CMD ["npm", "run", "start:dev"]

# CyberSafe Lebanon

A year-round, multilingual, privacy-preserving digital-safety platform for
adolescents and young adults in Lebanon. **Check → Understand → Act → Learn.**

This repository is built against `MASTER_AI_BUILD_PROMPT.md` and the
authoritative SRS supplied alongside it. See `ARCHITECTURE.md` for the system
design and `docs/adr/` for decisions made along the way.

## Status: Milestone 0 — foundation

Implemented so far:

- Monorepo (npm workspaces): `apps/{mobile,admin,api,worker}`,
  `packages/{contracts,ui,config,localization,security-rules}`.
- `apps/api` (NestJS): configuration validation, PostgreSQL (Prisma) and
  Redis wiring, `/health/live` + `/health/ready`, structured JSON logging,
  global exception handling that never leaks internals, an OpenTelemetry
  bootstrap, and mock adapters for AI/OCR/reputation/OIDC/push behind stable
  DI ports.
- `apps/worker` (NestJS + BullMQ): every queue named in the spec registered
  end-to-end (connection, retry/backoff, dead-letter retention) with a
  logging-only mock processor, plus its own health endpoints.
- `apps/admin` (Next.js): builds and renders a placeholder shell that checks
  API connectivity. Staff SSO/RBAC is not implemented yet.
- `apps/mobile` (Expo Router): guest-first onboarding (language → welcome →
  age band → privacy) and a Home tab shell, Arabic RTL wired from the first
  screen, Zustand for local UI state, TanStack Query for server state.
- PostgreSQL schema applied via a Prisma-mirrored migration generated from
  the supplied `DATABASE_SCHEMA.sql`.
- `infrastructure/docker/docker-compose.yml`: PostgreSQL+pgvector, Redis,
  MinIO, ClamAV, api, worker.
- CI (`.github/workflows/ci.yml`): install, lint, typecheck, unit tests,
  build, migration validation against a throwaway database, secret scan,
  dependency audit.

**Not implemented yet** (do not assume otherwise): authentication, guest
session persistence, the experience manifest / dynamic Home, deterministic
risk rules, real analysis pipeline, CyberBuddy/RAG, incident playbooks,
reporting routes, learning content, alerts/notifications, and every real
(non-mock) external provider integration. These land in Milestones 1–10 per
`MASTER_AI_BUILD_PROMPT.md` #38.

## Repository layout

```text
apps/
  mobile/    Expo Router client (guest-first, RTL, offline-aware)
  admin/     Next.js staff console
  api/       NestJS REST API
  worker/    NestJS + BullMQ background jobs
packages/
  contracts/      Zod DTOs shared by api/worker/mobile/admin
  ui/             Cross-platform design tokens (e.g. risk label+icon+color)
  config/         Shared ESLint/TSConfig/Prettier
  localization/   en/ar resources + RTL metadata, fr reserved
  security-rules/ Deterministic rule-engine types (engine ships Milestone 2)
infrastructure/
  docker/                 docker-compose.yml + dev Dockerfiles
  terraform-or-bicep/     reserved for the eventual hosting decision
docs/
  adr/            Architecture decision records
  api/openapi.yaml
  threat-model/
  runbooks/
```

## Local development

Prerequisites: Node.js 20+, Docker (for PostgreSQL/Redis/MinIO/ClamAV).

```bash
cp .env.example .env          # edit if you change any default port/credential
npm install
docker compose -f infrastructure/docker/docker-compose.yml up -d postgres redis minio clamav
npm run prisma:generate --workspace=@cybersafe/api
npx prisma migrate deploy --schema apps/api/prisma/schema.prisma
npm run build --workspace=@cybersafe/api
npm run start:dev --workspace=@cybersafe/api    # http://localhost:3000/health/live
npm run start:dev --workspace=@cybersafe/worker # http://localhost:3001/health/live
npm run dev --workspace=@cybersafe/admin        # http://localhost:3002
npm run start --workspace=@cybersafe/mobile     # Expo dev tools
```

No paid external service is required for local development: `AI_PROVIDER`,
`REPUTATION_PROVIDER` and `OCR_PROVIDER` all default to mock/disabled
adapters in `.env.example` (CODEX_README.md).

### Running checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Security and privacy posture

See `THREAT_MODEL.md`, `PRIVACY_DATA_MAP.md`, `DATA_RETENTION.md` and
`SECURITY_TEST_PLAN.md`. In short: guest-first with no mandatory account,
data minimization by default, no raw sensitive payloads in logs or
analytics, and every AI-assisted content change requires human approval
before publication.

## Contributing conventions

See `CODEX_README.md` (implementation conventions) and
`MASTER_AI_BUILD_PROMPT.md` (full build brief). Record any deviation from
the SRS as a new file under `docs/adr/`.

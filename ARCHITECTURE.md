# Architecture

See `docs/specification/CyberSafe_Lebanon_SRS_Technical_Design.md` sections
30–31 and 49 for the authoritative target architecture and service-to-service
diagram. This document tracks what actually exists in this repository today
and how it maps to that target.

## Dynamic-first principle

Per `MASTER_AI_BUILD_PROMPT.md` #2, the mobile/PWA client is a presentation
shell. Production content (home layout, alerts, lessons, FAQs, scam
patterns, risk rules, playbooks, reporting routes, prompt templates, source
registry) is backend/CMS-driven, versioned, and goes through a
draft → review → approve → publish → expire/rollback lifecycle. Milestone 0
does not implement any of that content pipeline yet — it only establishes
the boundary so no later milestone needs to hardcode content into
`apps/mobile`.

## Current system shape (Milestone 0)

```text
apps/mobile ---> apps/api (NestJS, /api/v1, unversioned /health/*)
apps/admin  ---> apps/api (/api/admin/v1 namespace — not implemented yet)
apps/api    ---> PostgreSQL 16 + pgvector (via Prisma)
apps/api    ---> Redis (health check only so far)
apps/worker ---> Redis (BullMQ connection; every named queue registered)
apps/worker ---> PostgreSQL (planned; not yet used by any processor)
```

`apps/api` and `apps/worker` both depend on provider **ports** (TypeScript
interfaces) rather than concrete SDKs:

- `AiGatewayPort` (`apps/api/src/adapters/ai`)
- `OcrPort` (`apps/api/src/adapters/ocr`)
- `ReputationPort` (`apps/api/src/adapters/reputation`)
- `OidcPort` (`apps/api/src/adapters/oidc`, public + staff tokens)
- `PushPort` (`apps/api/src/adapters/push`)

Each currently resolves to a mock implementation via NestJS DI
(`AdaptersModule`), selected implicitly by `.env.example`'s
`AI_PROVIDER=mock`, `REPUTATION_PROVIDER=disabled`, `OCR_PROVIDER=mock`. Real
provider adapters are added behind the same tokens in later milestones —
no domain module should need to change when that happens.

## Domain modules

The 23 backend domain modules listed in the SRS (`AuthModule`,
`AnalysisModule`, `ChatModule`, ...) are **not** created as empty stubs in
Milestone 0. Master prompt #41 says not to leave critical endpoints as
stubs in a milestone marked complete; an empty `@Module({})` per domain
would look implemented without being tested or functional. Instead, only
the foundation modules that are genuinely complete exist:
`ConfigurationModule`, `PrismaModule`, `HealthModule`, `AdaptersModule`,
`LoggerModule`. Each domain module is added starting the milestone that
actually implements it (see `docs/specification/MASTER_AI_BUILD_PROMPT.md`
#38 for the milestone → module mapping).

## Data model

`apps/api/prisma/schema.prisma` mirrors every table in
`docs/specification/DATABASE_SCHEMA.sql`. The baseline migration
(`apps/api/prisma/migrations/0001_init/migration.sql`) is that same SQL file
applied as-is. `knowledge_chunks.embedding` uses Prisma's `Unsupported("vector(1536)")`
type since Prisma has no native pgvector type; the HNSW/ivfflat index is
deliberately not created yet (see the comment at the end of that migration) —
it depends on the final embedding model choice, which is an open
product-owner decision (master prompt #43).

## Known limitations at the end of Milestone 0

- No authentication, no guest session persistence yet — `POST
/sessions/guest` does not exist.
- No experience manifest endpoint — `apps/mobile`'s Home tab is a static
  placeholder, not the server-driven Home described in master prompt #8.
- No deterministic risk rules or analysis pipeline.
- `apps/worker`'s processors only log job receipt; no queue has real
  business logic yet.
- `apps/admin` has no staff SSO/RBAC; it is an unauthenticated placeholder.
- OpenTelemetry traces have no destination unless
  `OTEL_EXPORTER_OTLP_ENDPOINT` is set; this is intentional for local dev.

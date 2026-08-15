# Threat model

Full STRIDE-style analysis is scheduled for Milestone 10 hardening
(`docs/specification/MASTER_AI_BUILD_PROMPT.md` #38, #35 "Security tests").
This document records the trust boundaries established in Milestone 0 so
later analysis has a concrete system to analyze, plus the controls already
in place.

## Trust boundaries (current)

1. **Client ↔ API.** `apps/mobile` and `apps/admin` are untrusted callers.
   `apps/api` validates every request body (`ValidationPipe` with
   `whitelist`/`forbidNonWhitelisted`), never trusts a client-supplied
   role/ownership ID (none exist yet — added with AuthModule), and never
   returns stack traces, SQL, or internal hostnames (`AllExceptionsFilter`).
2. **API ↔ database/cache.** Only `apps/api`/`apps/worker` hold
   `DATABASE_URL`/`REDIS_URL`; nothing routes these to a client-reachable
   surface. Prisma parameterizes all queries — no raw string-built SQL exists
   in this codebase.
3. **API/worker ↔ external providers.** Every provider (AI, OCR, reputation,
   OIDC, push) sits behind a port interface (see `ARCHITECTURE.md`). Secrets
   for real providers never enter client code (master prompt #40) and, once
   implemented, never enter AI model context (master prompt #24).
4. **Uploaded content.** Not implemented yet (Milestone 3). The port/adapter
   boundary and the quarantine-bucket object-storage layout are reserved in
   `.env.example` and `infrastructure/docker/docker-compose.yml` (MinIO) so
   the SSRF/malware-scan/MIME-validation controls in master prompt #9 and
   #11 have a concrete place to land.

## Controls already implemented

- Structured logging with an explicit redaction list (`apps/api/src/common/logging/logger.module.ts`,
  `apps/worker/src/common/logging/logger.module.ts`) covering Authorization
  headers, cookies, passwords, OTPs and tokens.
- A single exception filter (`AllExceptionsFilter`) so no controller can
  accidentally leak an unexpected error's message or stack to a client.
- `helmet()` applied to the API's HTTP surface.
- Environment validated at boot (`env.schema.ts` in both `apps/api` and
  `apps/worker`) — an invalid/missing secret fails startup instead of
  surfacing as a runtime error later.
- No `synchronize`/auto schema-sync anywhere; all schema changes are
  versioned Prisma/SQL migrations (master prompt #26, #40).

## Not yet analyzed / explicitly out of scope for Milestone 0

SSRF controls for server-side URL fetches, malware scanning, prompt
injection defenses, BOLA/authorization testing, and rate limiting are all
listed in master prompt #35 "Security tests" and depend on modules
(`AnalysisModule`, `UploadModule`, `ChatModule`, `AuthModule`) that do not
exist yet. Do not assume any of those controls are active until the
milestone that implements the corresponding module also updates this file.

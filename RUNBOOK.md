# Runbook

## Local development

See `README.md` "Local development" for the full command sequence. Quick
reference:

```bash
docker compose -f infrastructure/docker/docker-compose.yml up -d postgres redis minio clamav
npm run prisma:generate --workspace=@cybersafe/api
npx prisma migrate deploy --schema apps/api/prisma/schema.prisma
npm run start:dev --workspace=@cybersafe/api
npm run start:dev --workspace=@cybersafe/worker
```

## Health checks

| Service       | Liveness                                | Readiness                                                            |
| ------------- | --------------------------------------- | -------------------------------------------------------------------- |
| `apps/api`    | `GET http://localhost:3000/health/live` | `GET http://localhost:3000/health/ready` (checks PostgreSQL + Redis) |
| `apps/worker` | `GET http://localhost:3001/health/live` | `GET http://localhost:3001/health/ready` (checks Redis)              |

Liveness never depends on a downstream dependency (see
`docs/adr/0003-health-endpoints-unversioned.md` and the comment in
`apps/api/src/health/health.controller.ts`) — if liveness fails, the process
itself is the problem, not PostgreSQL/Redis.

## Common issues

**`prisma migrate deploy` fails with "extension vector does not exist".**
The `pgvector/pgvector:pg16` image (used in `docker-compose.yml`) ships the
extension; a plain `postgres:16` image does not. Confirm you're running the
compose file's `postgres` service, not a different local Postgres.

**API fails to boot with "Invalid environment configuration".**
`apps/api/src/config/env.schema.ts` validates every required variable at
startup and reports exactly which one is missing/invalid in the error
message — check that message against `.env.example` before looking further.

**Mobile app can't reach the API from a physical device/simulator.**
`EXPO_PUBLIC_API_BASE_URL` defaults to `http://localhost:3000/api/v1`, which
is not reachable from a physical device. Set it to your machine's LAN IP
when testing on real hardware.

## Production operations

Not applicable yet — no production environment exists. This section will be
completed as part of Milestone 10 hardening, alongside `INCIDENT_RESPONSE.md`
and `BACKUP_RESTORE.md`.

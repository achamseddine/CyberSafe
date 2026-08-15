# 3. Health endpoints are unversioned and outside the /api prefix

## Status

Accepted

## Context

Master prompt #25 puts the public API under `/api/v1`. Master prompt #42
step 11 separately asks for `/health/live` and `/health/ready` without
specifying whether they sit under that versioned prefix.

## Decision

`GET /health/live` and `GET /health/ready` are served at the bare paths
`/health/live` and `/health/ready`, excluded from both the `/api` prefix and
URI versioning, on both `apps/api` and `apps/worker`.

Rationale: these routes are consumed by infrastructure (container
orchestrator liveness/readiness probes, load balancer health checks), not
API clients. Coupling them to the API's version scheme would force
infrastructure config to change on every API version bump for no benefit.

## Consequences

- Infrastructure health-check configuration (Docker Compose, and later the
  orchestrator manifests referenced in `RUNBOOK.md`) should point at
  `/health/live` and `/health/ready`, not `/api/v1/health/*`.
- `docs/api/openapi.yaml` documents both paths outside any versioned
  `servers` assumption.

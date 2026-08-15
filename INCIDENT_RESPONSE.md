# Incident response (operational security incidents)

Not to be confused with the product's own "Something Happened" incident
_playbook_ feature for end users (see `CONTENT_GOVERNANCE.md` and SRS
section on incident playbooks) — this document covers what the engineering
team does when something goes wrong with the platform itself (breach,
outage, data exposure).

## Current state

No production environment exists yet. This is a placeholder structure to
fill in before the first production deployment (Milestone 10, master prompt
#38).

## Template to complete before go-live

1. **Severity classification** — define SEV1–SEV4 with concrete examples
   (e.g. SEV1 = confirmed data exposure of analysis content or credentials;
   SEV2 = AI provider or reputation provider outage degrading but not
   breaking core flows — see `apps/api`'s degradation behavior in
   `ARCHITECTURE.md`).
2. **On-call rotation and escalation path.**
3. **Detection sources** — link to the observability dashboards required by
   master prompt #31 (API error rate/latency, AI fallback rate, queue depth,
   provider failure rate) once they exist.
4. **Communication plan** — internal, and to affected users if personal
   data is involved, consistent with `PRIVACY_DATA_MAP.md` and applicable
   law.
5. **Post-incident review** — required for SEV1/SEV2, feeding back into
   `THREAT_MODEL.md` and `docs/adr/`.

## What exists today to support this later

- Structured JSON logs with `request_id`/`trace_id` correlation
  (`apps/api/src/common/logging`, `apps/worker/src/common/logging`).
- `AllExceptionsFilter` ensures error responses never leak the detail an
  attacker could use, while the full detail still reaches server logs keyed
  by `requestId`.
- OpenTelemetry bootstrap (`apps/api/src/tracing.ts`) ready to point at a
  collector via `OTEL_EXPORTER_OTLP_ENDPOINT`.

# Data retention

Master prompt #22 requires retention _jobs_, not merely a written policy.
None are implemented in Milestone 0 — this file records the target design so
the `retention-delete` BullMQ queue (already registered and running in
`apps/worker`, see `apps/worker/src/queues/queue-names.ts`) has a concrete
spec to implement against once the modules that produce retainable data
exist.

## Configured knobs (`.env.example`)

| Variable                          | Default | Applies to                                                |
| --------------------------------- | ------- | --------------------------------------------------------- |
| `ANALYSIS_RAW_UPLOAD_TTL_MINUTES` | 10      | Raw image uploads in the quarantine object-storage bucket |
| `CHAT_RETENTION_DAYS`             | 30      | `chat_messages.content_redacted`                          |
| `GUEST_SESSION_TTL_DAYS`          | 30      | `anonymous_sessions`                                      |

Exact values are a product-owner decision (master prompt #43) and may change
before launch; the mechanism (a scheduled job reading these env vars) should
not need to change when the values do.

## Planned job design (target for the milestone that implements it)

1. A repeatable BullMQ job on the `retention-delete` queue, scheduled hourly.
2. Deletes/anonymizes rows past their TTL in a single transaction per batch,
   writing an `audit_logs` entry per batch (not per row, to avoid an audit
   log that itself becomes a retention liability).
3. Raw upload deletion additionally verifies the object-storage delete
   succeeded before marking `analyses.raw_upload_deleted_at`.
4. Exposed via a dashboard metric (queue depth / last successful run) per
   master prompt #31 observability requirements.

## User-initiated deletion

`DELETE /me` and `DELETE /analyses/{id}` (see `docs/api/openapi.yaml`) are
specified but not implemented in Milestone 0. Acceptance gate #12 in the
master prompt ("user deletion/history deletion works") is not yet met and
must not be reported as met until `UserModule`/`AnalysisModule` ship it.

# Privacy data map

Full data-flow mapping is a Milestone 10 deliverable once every module that
touches personal data exists. This document tracks what actually stores or
processes data as of Milestone 0.

## Principle

Privacy-by-design and data minimization (master prompt #22) — not
"zero-knowledge" (no cryptographic zero-knowledge proof architecture is
implemented or planned; that term is never used to describe this product).

## Data currently stored

None. Milestone 0 ships the database schema (`apps/api/prisma/schema.prisma`)
but no domain module writes to it yet — `AdaptersModule`'s mocks are
in-memory/stateless, and `apps/mobile`'s Zustand store holds only
non-secret local UI state (selected locale, age band selection in progress,
onboarding-completed flag — see SRS #32 "Local non-secret state").

## Data the schema reserves (not yet populated)

See `docs/specification/DATABASE_SCHEMA.sql` for the full column-level
definitions. Categories, per SRS #32 and the schema:

| Category                    | Tables                                               | Notes                                                                                                                 |
| --------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Identity (optional account) | `users`, `user_identities`                           | OIDC subject only; no password storage planned (master prompt #6)                                                     |
| Guest sessions              | `anonymous_sessions`                                 | Time-bounded (`expires_at`), no PII required                                                                          |
| Devices/push                | `devices`                                            | `push_token_ciphertext` — token stored encrypted, never plaintext                                                     |
| Analysis (Check Something)  | `analyses`, `analysis_inputs`, `analysis_indicators` | Text/URLs stored **redacted**; raw uploads live only in quarantine object storage with a short TTL, never in Postgres |
| Chat (CyberBuddy)           | `conversations`, `chat_messages`                     | `content_redacted`; retention bounded by `CHAT_RETENTION_DAYS`                                                        |
| Audit                       | `audit_logs`                                         | `ip_hash` (hashed, not raw IP), `user_agent_class` (coarse class, not full UA string)                                 |

## Controls already in place

- `.env.example`'s `ANALYSIS_RAW_UPLOAD_TTL_MINUTES`, `CHAT_RETENTION_DAYS`,
  `GUEST_SESSION_TTL_DAYS` reserve the retention knobs `DATA_RETENTION.md`
  will implement as scheduled jobs.
- Structured logs redact secrets/tokens by default (see `THREAT_MODEL.md`).
- No analytics events are emitted yet; when `AnalyticsModule` ships
  (Milestone 9), master prompt #32 requires raw submitted content is never
  sent as an event parameter.

## Explicitly out of scope until a product-owner decision

Exact retention periods, analytics consent/legal basis, and whether under-13
users are supported at all remain open per master prompt #43. Nothing in
this codebase should be read as having decided those questions.

# Security test plan

Maps to OWASP MASVS/MASTG (mobile), ASVS 5.x (backend/admin/web), and OWASP
LLM application security guidance (AI workflows) per master prompt #30.

## Implemented and verified in Milestone 0

| Control                            | Where                                                                       | Verification                                                          |
| ---------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| No secrets in git                  | `.env.example` only, real `.env` gitignored                                 | `git-secrets`/gitleaks in CI (`.github/workflows/ci.yml`)             |
| Environment validated at boot      | `apps/api/src/config/env.schema.ts`, `apps/worker/src/config/env.schema.ts` | Unit tests: `env.schema.spec.ts`                                      |
| No unhandled error leaks internals | `apps/api/src/common/filters/all-exceptions.filter.ts`                      | Unit test: `all-exceptions.filter.spec.ts`                            |
| No `synchronize`/auto DB sync      | Prisma migrations only, `prisma.schema` has no `db push` in any script      | Manual review — grep for `db push`/`synchronize` finds none           |
| Dependency scanning                | `npm audit` in CI                                                           | `.github/workflows/ci.yml` `dependency-scan` job                      |
| Secret scanning                    | gitleaks in CI                                                              | `.github/workflows/ci.yml` `secret-scan` job                          |
| Structured logs redact secrets     | `logger.module.ts` (api + worker) redact lists                              | Manual review; add a log-content test once a real request path exists |

## Not yet applicable (module doesn't exist)

- BOLA/authorization testing — no authenticated endpoint exists yet
  (`AuthModule` ships Milestone 1).
- SSRF testing — no server-side URL fetch exists yet (`AnalysisModule`/
  `ReputationModule` ship Milestone 2).
- File-upload abuse testing — no upload endpoint exists yet (`UploadModule`
  ships Milestone 3).
- Prompt injection / model data leakage testing — no real AI provider call
  exists yet (see `AI_MODEL_CARD.md`); the mock adapter makes no model call
  at all.
- Malicious remote manifest testing — the experience manifest endpoint
  doesn't exist yet (Milestone 1).
- Admin RBAC testing — `apps/admin` has no auth at all yet, so there is no
  RBAC to test; do not treat the current placeholder as a passing state.

## Process

Each milestone that introduces one of the "not yet applicable" rows above
must add: (a) the control, (b) an automated test for it, (c) an update to
this table moving the row from "not yet applicable" to "implemented and
verified" with a link to the test. A row should never be deleted to make
this file look more complete than the code is.

# Content governance

## Publication lifecycle (target)

Every piece of safety-critical content — home cards, alerts, lessons, FAQs,
risk rules, playbooks, reporting routes, prompt templates — moves through:

```
DRAFT → AI_PROPOSED → IN_REVIEW → SECURITY/SAFEGUARDING_REVIEW (when applicable)
       → APPROVED → SCHEDULED/PUBLISHED → EXPIRED/ARCHIVED
```

(master prompt #2). **AI proposes; authorized humans approve.** High-impact
safety guidance must never auto-publish from an LLM.

## Current state: not implemented

`content_items` / `content_versions` / `content_translations` exist as
database tables (see `apps/api/prisma/schema.prisma`) but no
`ContentModule`, `ContentProposalModule`, or `ReviewWorkflowModule` exists
yet, and `apps/admin` has no review UI. This document exists now so the
milestone that implements them (Milestone 4, per master prompt #38) has an
agreed lifecycle to build against rather than inventing one mid-milestone.

## Rules that apply once the pipeline exists

- No draft content is ever returned by a public (non-admin) endpoint.
- Expired or unverified reporting routes stop appearing as current
  (`review_due_at`, `expires_at` on the relevant tables).
- Every content/rule/route/source record carries `owner`, `version`,
  `status`, and the freshness fields listed in master prompt #17.
- AI-authored proposals (`NEW_ALERT`, `UPDATE_RISK_RULE`, ... — full list in
  master prompt #16) are stored as proposals, never written directly to the
  published tables.

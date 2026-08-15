# Safeguarding escalation

## Current state: not implemented

The high-risk safety-intent override described in master prompt #13
(`CHILD_SAFETY`, `SEXTORTION`, `EXTORTION`, `PHYSICAL_DANGER`, etc.) requires
`ChatModule`, `KnowledgeModule`, and an approved-content set that do not
exist yet (Milestone 5 per master prompt #38). CyberBuddy is not implemented
in Milestone 0 — there is no chat endpoint to escalate from.

## Non-negotiable requirements once built

- These categories must **not** depend on keyword matching alone: a rules +
  classifier combination with a conservative fallback is required.
- A match bypasses normal generative answers entirely and returns an
  approved playbook/escalation response with verified support routes.
- The platform must never ingest or retain intimate images. If a user
  attempts to submit disallowed sensitive material, the upload stops and the
  user receives safe instructions — nothing is stored.
- Actual safeguarding escalation partners (who gets notified, under what
  legal basis, in what jurisdiction) are an explicit open product-owner
  decision (master prompt #43) and must not be hardcoded ahead of that
  decision.

## Who to contact today

There is no production deployment yet. This file will be updated with real
escalation contacts and SLAs before any safeguarding-relevant feature (chat,
incident triage, reporting routes) reaches a live environment with real
users.

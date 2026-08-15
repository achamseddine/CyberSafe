# @cybersafe/security-rules

Shared TypeScript types for the deterministic phishing/scam rule engine described in
master prompt sections 10 and 26.

## Scope at Milestone 0

This package currently exports **types only**. The actual rule catalogue, rule-set
versioning, dry-run/simulation runner and the policy combiner are backend business
logic and are implemented in `apps/api`'s `RiskRuleModule` starting Milestone 2
(text/URL analysis), per the phased build plan in `MASTER_AI_BUILD_PROMPT.md` #38.

Do not add production rule content here without going through the rule lifecycle
(`DRAFT -> SIMULATED -> SECURITY_REVIEWED -> APPROVED -> ACTIVE -> RETIRED`) once
that module exists.

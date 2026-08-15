# AI model card

## Current state: mock only

Milestone 0 ships `MockAiGatewayAdapter`
(`apps/api/src/adapters/ai/mock-ai-gateway.adapter.ts`) behind the
`AiGatewayPort` interface. It is deterministic, offline, and makes no
network calls. No real AI provider is integrated yet — `AI_PROVIDER=mock`
in `.env.example`, and CODEX_README.md is explicit that a real provider is
not wired in "until the mock pipeline, schemas, security boundaries, and
evaluation fixtures are working."

The AI provider, model, and embedding model remain open product-owner
decisions (master prompt #43).

## What the mock does

Given redacted text and a list of deterministic indicator codes already
extracted by the rules pipeline, it returns a suggested risk level of at
most `CAUTION` — it never returns `HIGH_RISK` on its own, matching the real
policy-combiner contract it stands in for (deterministic signals, not the
AI, are what may escalate to `HIGH_RISK`; see master prompt #10).

## Template for the real model card (fill in once a provider is selected)

- Provider / model identifier / version
- Training data provenance and cutoff (as disclosed by the provider)
- Intended use: structured explanation of already-extracted, already-redacted
  evidence — never fetching URLs, never given raw unredacted user content,
  never used for authoritative reporting-procedure answers (master prompt
  #12, #24)
- Known limitations and failure modes
- Prompt template version(s) in use and where they are tracked
  (`PromptTemplateModule`, not yet implemented)
- Evaluation results — see `AI_EVALUATION.md`
- Human-review requirement for any AI-proposed content before publication
  (master prompt #2, #16)

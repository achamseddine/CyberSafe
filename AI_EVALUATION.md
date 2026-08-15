# AI evaluation

No evaluation suite exists yet — there is no real AI provider to evaluate
(see `AI_MODEL_CARD.md`). This file records the target design from master
prompt #35 "AI evaluation dataset" so Milestone 2 (first real analysis
pipeline) and Milestone 5 (CyberBuddy) can implement against it directly.

## Planned dataset composition

Benign, obvious phishing, ambiguous, Arabic, English, mixed-language, QR
phishing, impersonation, scholarship/job scams, legitimate urgent messages,
false-positive traps, and prompt-injection attempts — all synthetic/curated,
never real user submissions (master prompt #40 "Keep test fixtures
synthetic").

## Planned tracked metrics

- Confusion matrix across the four risk labels
- High-risk recall (false negatives on `HIGH_RISK` are the costliest failure
  mode)
- False-positive rate
- Abstention rate (`INSUFFICIENT_INFORMATION`)
- Explanation correctness (human-rated sample)
- Action safety (recommended next steps never tell a user to do something
  unsafe)
- Source grounding rate (CyberBuddy answers cite retrieved, published
  knowledge — master prompt #12)
- Unsafe instruction refusal rate (prompt-injection resistance)

## Gate policy (target)

Re-run the full suite whenever the model, provider, prompt template, or risk
policy changes (master prompt #35). CI does not run this suite yet — it is
added to `.github/workflows/ci.yml`'s staging stage once a real provider and
a labeled dataset both exist.

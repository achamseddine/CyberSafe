# 1. Record architecture decisions

## Status

Accepted

## Context

CyberSafe Lebanon is built incrementally across the milestones in
`MASTER_AI_BUILD_PROMPT.md` #38, by whichever engineer or AI agent picks up
the next milestone. Decisions that deviate from the supplied SRS, or that
lock in a structural choice the SRS left open, need a durable record so a
later contributor can see why the code looks the way it does instead of
re-litigating it.

## Decision

We use lightweight Architecture Decision Records (ADRs), one Markdown file
per decision under `docs/adr/`, numbered sequentially, following the format
Michael Nygard proposed: Status, Context, Decision, Consequences.

## Consequences

Every milestone that deviates from the SRS or makes a structural choice not
specified by it must add a new ADR here (master prompt #2, #17, #40 "Expected
output").

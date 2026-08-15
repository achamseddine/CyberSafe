# 2. Use npm workspaces for the monorepo, not pnpm or a build orchestrator

## Status

Accepted

## Context

`MASTER_AI_BUILD_PROMPT.md` and the SRS specify the monorepo's directory
layout (`apps/*`, `packages/*`, ...) but not a package manager or build
orchestrator. Common choices are npm workspaces, pnpm workspaces (optionally
with Turborepo/Nx), or Yarn workspaces.

## Decision

Use plain npm workspaces (npm 10, bundled with Node 20) with no additional
build orchestrator for Milestone 0.

Rationale:

- Zero additional tooling to install or pin; `npm ci` is enough for CI and
  local setup, which matters for "a developer should be able to run a
  functional local environment without paid APIs" (master prompt #37).
- Expo/React Native tooling has known friction with pnpm's strict
  node_modules layout; npm's hoisted layout avoids that entirely.
- The workspace count (4 apps + 5 packages) does not yet justify a task
  orchestrator's caching/graph features. `npm run <script> --workspaces` is
  sufficient through at least the next few milestones.

## Consequences

- Root scripts (`lint`, `typecheck`, `test`, `build`) run every workspace's
  same-named script unconditionally via `--if-present`; there is no
  dependency-graph-aware incremental build yet.
- If build times or cross-package caching become a problem in later
  milestones (e.g. once the AI evaluation suite or E2E suite is added to CI),
  introducing Turborepo or Nx is a non-breaking follow-up — it does not
  require moving off npm workspaces.

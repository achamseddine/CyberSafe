# Specification archive

These files are the authoritative project inputs supplied with the original
build request (see `PACKAGE_MANIFEST.md`). They are checked in verbatim so
implementers and future AI agents can reference them without needing the
original upload, and so `docs/adr/` entries can cite specific section
numbers that stay stable over time.

Do not edit these files. If the specification needs to change, that is a
product-owner decision that should produce a new dated version, not an
in-place edit of the baseline.

- `MASTER_AI_BUILD_PROMPT.md` — the build brief this repository follows.
- `CyberSafe_Lebanon_SRS_Technical_Design.md` — authoritative SRS/architecture.
- `CODEX_README.md` — implementation conventions.
- `DATABASE_SCHEMA.sql` — baseline schema (see `apps/api/prisma/schema.prisma`
  and `apps/api/prisma/migrations/0001_init/` for the applied version).
- `CyberSafe_Lebanon_Technical_Specification_v2_Dynamic.pdf` — human-readable
  reference; the Markdown SRS is the implementation-friendly source.

The API contract baseline lives at `docs/api/openapi.yaml` (expanded as
endpoints ship) rather than here, and the configuration contract baseline is
the root `.env.example`.

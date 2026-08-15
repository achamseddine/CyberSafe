# Backup and restore

## Current state

No production environment exists yet, so there is no backup policy to
execute. This document records the target design so it is not invented
under time pressure during Milestone 10 hardening.

## Target design

- **PostgreSQL**: continuous WAL archiving plus daily full snapshots once a
  managed provider is selected (master prompt #43 leaves "production
  cloud/hosting location" open). Point-in-time recovery target: to be set
  once RPO/RTO targets are agreed with the product owner.
- **Object storage (quarantine/admin-source buckets)**: given the
  quarantine bucket is designed to be short-lived by policy
  (`ANALYSIS_RAW_UPLOAD_TTL_MINUTES`), it is explicitly **not** a backup
  target — backing up data scheduled for deletion would undermine
  `DATA_RETENTION.md`. The admin-source bucket (approved knowledge/source
  documents) does need backup coverage.
- **Redis**: treated as a cache/queue, not a system of record — no backup
  required, but BullMQ job loss on a Redis failure should be acceptable
  (jobs are re-enqueued from PostgreSQL state where applicable, once that
  logic exists).

## Restore drill

A documented, tested restore drill (not just a backup that has never been
restored) is required before go-live and should be logged here with date,
duration, and RPO/RTO actually achieved once the target design above is
implemented.

## What exists today

The Prisma migration history under `apps/api/prisma/migrations/` is itself
the schema's source of truth and can rebuild an empty database from
scratch (`npx prisma migrate deploy`); this is a starting point for
disaster recovery of _schema_, not of _data_.

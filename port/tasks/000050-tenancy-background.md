needs: 000040
gate: port/gates/go.sh tenancy
mode: yolo
commit: feat(tenancy): tenant-aware jobs, scheduler, cache and storage
---
Make background work and per-tenant resources tenant-aware in `api-go/tenancy/`.

Read `port/LARAVEL-GO-NOTES.md` sections 7 and 8 and "Tenancy for package authors". For the PHP behaviour read `api/packages/tenancy/src/Jobs`, `api/packages/tenancy/src/Storage` and the console commands `schedule-loop` and `work-once` in `api/packages/tenancy/src/Console`.

Build:
1. Queue: one queue in the platform database. A job middleware (or a wrapper type) that stores the tenant id when the job is dispatched inside a tenant context and calls `tenancy.Run` with that tenant before the job handler executes. A job dispatched without a tenant runs on the platform connection.
2. Scheduler helper `tenancy.Schedule(...)` that runs a scheduled function once per active tenant using `tenancy.Each`.
3. Cache: helper `tenancy.Cache(ctx)` that returns a cache whose keys are prefixed with the tenant id, so tenants never read each other's keys.
4. Storage: helper `tenancy.Disk(ctx)` that returns a disk for the tenant's bucket (S3-compatible, from the tenant row and platform config), with a local-directory-per-tenant fallback when no bucket is configured (used in tests).
5. Extend "Tenancy for package authors" in `port/LARAVEL-GO-NOTES.md` with these four helpers.

Tests: a job dispatched from a request to `a.test` writes into tenant A's database only; cache keys are isolated between tenants; files written by A are not listed for B; the scheduled function runs for both tenants.

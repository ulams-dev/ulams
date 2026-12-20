needs: 000030
gate: port/gates/go.sh tenancy
mode: yolo
commit: feat(tenancy): per-tenant database connections with an isolation test
---
Build the second half of multi-tenancy in `api-go/tenancy/`: one database connection pool per tenant.

Read `port/LARAVEL-GO-NOTES.md` section 5 and the database documentation about opening connections at runtime.

Build:
1. `Pools`: a mutex-guarded map from tenant id to an open connection. Opens lazily from the tenant's `db_name`, `db_user`, `db_password` and the platform host and port, with a small `MaxConnections` (5). Closes pools idle for more than 15 minutes. Has `Close()` for shutdown.
2. Extend the `Identify` middleware: after resolving the tenant, bind the tenant's connection to the request context so that every model query made with that request or context goes to the tenant database. Handlers must not need to know about tenancy.
3. `tenancy.Run(ctx, tenant, fn)`: runs `fn` with a context bound to that tenant. Jobs, commands and the scheduler will use it.
4. `tenancy.Each(ctx, fn)`: runs `fn` for every active tenant, one after another, and continues after an error in one tenant (collect and return the errors).
5. A test helper `tenancytest.TwoTenants(t)` in `api-go/tenancy/tenancytest/`: creates two tenant databases in the test PostgreSQL (unique names per test, dropped in cleanup), registers them as hosts `a.test` and `b.test`, runs the tenant migrations in both, and returns both tenants. Later packages use this helper in their isolation tests, so document it in `port/LARAVEL-GO-NOTES.md` in a new section "Tenancy for package authors" (how to write a handler, a job and an isolation test).

Tests: a row written through a request to `a.test` is visible on `a.test` and not on `b.test`; two concurrent requests to different hosts do not mix connections (run 50 of each in parallel with `-race` in mind); `Each` visits both tenants; `Run` binds the right database.

needs: 000020
gate: port/gates/go.sh tenancy
mode: yolo
commit: feat(tenancy): tenant registry and host resolver
---
Build the first half of multi-tenancy in `api-go/tenancy/` (Go package `tenancy`).

Background: one deployment serves many domains. Each domain is a tenant with its own PostgreSQL database and role, its own S3 bucket and its own application key. The platform database (the default `DATABASE_URL` connection) has a `tenants` table that lists them. Read the PHP reference first: list `api/packages/tenancy/src/Models` and `api/packages/tenancy/src/Services`, read the Tenant model, the migration that creates `tenants` (search `api/packages/tenancy` and `api/database/migrations` for `'tenants'`), and `api/packages/tenancy/src/Http` for the middleware that rejects unknown hosts. Note how secrets in the table are stored (plain or encrypted with the Laravel encrypter); if encrypted, implement a compatible decrypter (AES-256-CBC, base64 JSON payload with iv, value, mac) with tests using a fixed key.

Build:
1. A migration for the `tenants` table with exactly the PHP columns, and a `Tenant` model.
2. `Registry`: loads tenants by host from the platform database, caches them in memory for 60 seconds, has `Forget(host)`.
3. `ResolveHost(r)`: takes the host from `X-Forwarded-Host` (first value) and falls back to `Host`, lower-cases it and strips the port.
4. Middleware `Identify`: resolves the tenant, stores it in the request context, returns 404 JSON for an unknown or inactive host (same behaviour as the PHP middleware). `tenancy.From(ctx)` returns the current tenant.
5. Register the package in `bootstrap/app.go`.

Tests (in `api-go/tenancy/`): host parsing table test; known host passes; unknown host gets 404; inactive tenant gets 404; cache is used and `Forget` works.

needs: 000070
gate: port/gates/go.sh permissions
mode: yolo
commit: feat(permissions): roles and permissions compatible with the PHP tables
---
Build `api-go/permissions/` (Go package `permissions`): roles and permissions on the tables that `spatie/laravel-permission` uses in PHP: `roles`, `permissions`, `model_has_roles`, `model_has_permissions`, `role_has_permissions`. Read the PHP migration for the exact columns (search `api/database/migrations` and `api/packages` for `model_has_roles`) and note the `guard_name` and `model_type` values the PHP app writes.

Build:
1. Models and test migrations for the five tables.
2. `Can(ctx, user, permission)`, `HasRole(ctx, user, role)`, `Assign`, `Remove`, `SyncRoles`, `GivePermission`, with a per-request cache of the user's permissions.
3. Middleware `permissions.Require("name")` that returns 403 JSON with the same body as PHP when the current user (from `passport`) lacks the permission.
4. `permissions.Define(names...)`: lets a package declare its permissions at registration, and a console command that inserts the missing ones for a tenant (and for all tenants with `tenancy.Each`).
5. This task covers only the shared mechanism. The PHP package `api/packages/permissions` (its HTTP API for managing roles) is ported later as a normal package into the same directory; do not port its controllers now.

Tests: direct permission, permission through a role, missing permission gives 403, isolation between two tenants.

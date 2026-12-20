# 0104. Port the API to Laravel Go, executed by a local model

- Status: Accepted
- Date: 2026-12-20
- Plan: `docs/plans/go-port.md`

## Context and problem statement

Laravel published an official Go framework (beta, first announced 2026-12-02). The API is 62
PHP packages (168k source lines, 105k test lines) that no longer depend on upstream
`escolalms/*` code, and H5P already runs as a separate Node service. A Go rewrite would replace
php-fpm, Horizon and per-tenant workers with one binary and remove Redis as a hard dependency.
The owner wants the rewrite done by Qwen4 running on the local gaming PC, with the owner
observing only.

## Considered options

1. Keep the PHP API and use Go only for new, separate services.
2. Port to Laravel Rust.
3. Port to Laravel Go package by package, behind Caddy, on the same tenant databases.

## Decision

Option 3. The port follows `docs/plans/go-port.md`:

- Target fidelity is about 90% identical behaviour, measured by replaying recorded PHP
  request/response pairs against Go (status code and JSON shape).
- Multi-tenancy keeps one database per tenant; the tenant is resolved from the request host
  through a registry in the platform database, replacing one env file per tenant.
- PHP and Go run side by side on the same schema until the last package is cut over.
- Work runs unattended on the gaming PC in small tasks sized for a 250k context window. A task
  that cannot be fixed is parked; the queue never blocks.
- Wave 0 (tenancy, token guard, the `contracts` package that cuts the 30-package dependency
  cycle) is built by the same local model as the rest, as small gated tasks with two-tenant
  isolation tests. Nothing in the loop depends on another machine or a hosted model.
- A report follows a three-package pilot; the loop continues and the owner can stop it.

## Consequences

- Three spec rules are relaxed for ported packages: "follow existing package patterns as
  composer packages", "existing tests stay green" (the PHP tests remain the oracle until a
  package is cut over) and "H5P and SCORM behaviour unchanged" (SCORM is re-implemented; H5P is
  untouched). `docs/ROADMAP-PROMPT.md` is not edited by this ADR; the owner decides the wording.
- Laravel Go is a beta with announced breaking changes; the version is pinned and upgraded only
  between waves.
- Passport tokens, roles and permissions, soft deletes and localisation have no framework
  equivalent and are written in Wave 0.
- Still open (plan section 12): whether commerce packages are ported or retired for Sylius,
  which packages are dropped, and whether PHP feature work freezes per wave.

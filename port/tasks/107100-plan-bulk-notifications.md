needs: 0000 inv:bulk-notifications
gate: port/gates/plan.sh 1071
mode: yolo
commit: docs(port): task plan for bulk-notifications
---
Plan the port of the PHP package `bulk-notifications` (wave: events and integrations). You write task files; you do not write Go code in this task.

Read `port/TASK-FORMAT.md`, `port/packages/bulk-notifications/inventory.md` (especially "Proposed task split") and the skill `.agents/skills/porting-ulams-package/SKILL.md`. Check the real file sizes with `find api/packages/bulk-notifications -name '*.php' | xargs wc -l`.

Write task files `port/tasks/107101-bulk-notifications-<slug>.md`, `107102-...` and so on, in the order they must run, following the format exactly. Each file needs `needs:` (the previous task id of this package, so a parked task stops the ones that build on it), `gate: port/gates/go.sh bulknotifications`, `mode: yolo`, a `commit:` line and a body.

Rules:
- The Go code goes to `api-go/bulknotifications/` (Go package `bulknotifications`).
- Each task reads at most 1,500 lines of PHP and names those files with their line counts. Split large files by function ranges. A package of 400 PHP lines can be two tasks; a package of 10,000 lines needs fifteen or more.
- Usual order: migrations and models; services (one task per service or per 1,500 lines); requests, resources, handlers and routes (grouped by controller); events, listeners, jobs, commands, schedule; remaining tests. Every task ports the PHPUnit tests of what it builds, and handler tasks include the two-tenant isolation test.
- Every body starts with: "Follow the skill `.agents/skills/porting-ulams-package/SKILL.md`." and lists routes, tables and JSON fields from the inventory that the task covers, so the agent does not need the whole inventory.
- For calls into other packages, name the `contracts` interface to use or add (see `port/CONTRACTS.md`, and `port/CONTRACT-MAP.md` if it exists).
- If the inventory names a third-party PHP library with real logic, the task that needs it names a Go library candidate and tells the agent to record it in `port/DEPENDENCIES.md` with its licence, or to park the feature in `port/packages/bulk-notifications/deviations.md` if no maintained library exists.
- Last file: `port/tasks/107199-bulk-notifications-review.md` with `gate: port/gates/go.sh && port/gates/file.sh port/packages/bulk-notifications/review.md REVIEW-COMPLETE` as described in `port/TASK-FORMAT.md`.
- If the package has no PHP worth porting (config only, or replaced by a framework feature), still write `107101` as a small task that records this in `port/packages/bulk-notifications/deviations.md` plus whatever registration is needed, and the `107199` review.

needs: 0000 inv:pencil-spaces
gate: port/gates/plan.sh 1066
mode: yolo
commit: docs(port): task plan for pencil-spaces
---
Plan the port of the PHP package `pencil-spaces` (wave: events and integrations). You write task files; you do not write Go code in this task.

Read `port/TASK-FORMAT.md`, `port/packages/pencil-spaces/inventory.md` (especially "Proposed task split") and the skill `.agents/skills/porting-ulams-package/SKILL.md`. Check the real file sizes with `find api/packages/pencil-spaces -name '*.php' | xargs wc -l`.

Write task files `port/tasks/106601-pencil-spaces-<slug>.md`, `106602-...` and so on, in the order they must run, following the format exactly. Each file needs `needs:` (the previous task id of this package, so a parked task stops the ones that build on it), `gate: port/gates/go.sh pencilspaces`, `mode: yolo`, a `commit:` line and a body.

Rules:
- The Go code goes to `api-go/pencilspaces/` (Go package `pencilspaces`).
- Each task reads at most 1,500 lines of PHP and names those files with their line counts. Split large files by function ranges. A package of 400 PHP lines can be two tasks; a package of 10,000 lines needs fifteen or more.
- Usual order: migrations and models; services (one task per service or per 1,500 lines); requests, resources, handlers and routes (grouped by controller); events, listeners, jobs, commands, schedule; remaining tests. Every task ports the PHPUnit tests of what it builds, and handler tasks include the two-tenant isolation test.
- Every body starts with: "Follow the skill `.agents/skills/porting-ulams-package/SKILL.md`." and lists routes, tables and JSON fields from the inventory that the task covers, so the agent does not need the whole inventory.
- For calls into other packages, name the `contracts` interface to use or add (see `port/CONTRACTS.md`, and `port/CONTRACT-MAP.md` if it exists).
- If the inventory names a third-party PHP library with real logic, the task that needs it names a Go library candidate and tells the agent to record it in `port/DEPENDENCIES.md` with its licence, or to park the feature in `port/packages/pencil-spaces/deviations.md` if no maintained library exists.
- Last file: `port/tasks/106699-pencil-spaces-review.md` with `gate: port/gates/go.sh && port/gates/file.sh port/packages/pencil-spaces/review.md REVIEW-COMPLETE` as described in `port/TASK-FORMAT.md`.
- If the package has no PHP worth porting (config only, or replaced by a framework feature), still write `106601` as a small task that records this in `port/packages/pencil-spaces/deviations.md` plus whatever registration is needed, and the `106699` review.

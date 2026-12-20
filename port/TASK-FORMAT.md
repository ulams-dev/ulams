# Task file format

One file per task in `port/tasks/`. The loop runs files in name order, one at a time, each in a fresh agent session.

Name: `<6 digits>-<package>-<slug>.md`. Package tasks use the package's 4-digit base followed by `01` to `98`, in the order they must run; `99` is the review task.

```
needs: <ids or id prefixes that must be done first, space separated; optional>
gate: <shell command run from the repository root; exit 0 means the task is accepted>
mode: yolo
commit: <conventional commit message, e.g. feat(tags): port models and migrations>
---
Body: what to build, written for an agent that knows nothing else.
```

Rules for the body
- Name the exact PHP files to read, with line counts. At most 1,500 PHP lines per task.
- Name the Go files to create, under `api-go/<package>/` (Go package name: the package name without dashes or underscores).
- State the tables, routes and JSON shapes involved, taken from `port/packages/<package>/inventory.md`.
- Name the PHPUnit test files to port into Go tests in this task.
- One concern per task: migrations+models, services, handlers+routes, jobs+listeners+commands, tests.

Gates
- Code tasks: `port/gates/go.sh <go package dir>`, for example `port/gates/go.sh tags`. It builds and vets everything and runs that package's tests.
- Review task (`99`): `port/gates/go.sh && port/gates/file.sh port/packages/<package>/review.md REVIEW-COMPLETE`. The review compares the Go package with the inventory route by route, lists what is missing, writes `review.md` ending with the line `REVIEW-COMPLETE`, and makes sure `deviations.md` exists.

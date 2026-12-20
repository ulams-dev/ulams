needs: 000090
gate: port/gates/go.sh contracts
mode: yolo
commit: feat(contracts): shared interfaces package and service registry
---
Create `api-go/contracts/` (Go package `contracts`). In PHP, 30 packages depend on each other in a cycle. Go forbids import cycles, so packages talk to each other through interfaces that live here.

Rules to implement and document:
1. `contracts` imports nothing from other `api-go` packages (only the standard library and the framework).
2. It holds small data structs shared between packages (for example `UserRef{ID, Email, FirstName, LastName}`, `CourseRef{ID, Title}`) and interfaces named after the providing package (for example `Courses`, `Files`, `Settings`), each with only the methods another package really calls.
3. A registry: `contracts.Provide[T](impl)` and `contracts.Use[T]()` (or a struct of named fields, whichever fits the framework's container best; check the docs for the container or dependency injection first and prefer it). `Use` of something not provided returns a clear error naming the missing provider; it never panics in a request.
4. Start with only: `UserRef`, a `Users` interface (`Find(ctx, id)`), and the registry. Later package tasks add what they need.
5. Write `port/CONTRACTS.md`: the rules above, how to add an interface, how a package provides its implementation in `Register`, how a test supplies a fake. State the default rule: a package may import `compat`, `tenancy`, `passport`, `permissions`, `contracts` and nothing else from `api-go`; any exception is listed in a table in this file.

Tests: provide and use round trip, missing provider error, a fake in a test.

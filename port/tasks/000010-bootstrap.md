needs: 
gate: port/gates/go.sh
mode: yolo
commit: feat(port): scaffold the Laravel Go application
---
Create the Laravel Go application in `api-go/`.

1. From the repository root run `laravel new api-go --go </dev/null` (the `laravel` CLI is on PATH; the redirect makes it non-interactive). If `api-go/` already exists from an earlier attempt, inspect it and repair it instead of recreating it.
2. Remove the nested git repository if the installer created one: `rm -rf api-go/.git`.
3. The installer puts agent skills in `api-go/.agents/skills/`. Copy them to the repository root: `mkdir -p .agents/skills && cp -R api-go/.agents/skills/. .agents/skills/`.
4. Start the development database: `docker compose -f port/compose.yml up -d --wait`. It listens on `127.0.0.1:5433`, user `postgres`, no password. Create the databases `ulams_port` and `ulams_port_test` if they do not exist (use `docker compose -f port/compose.yml exec -T postgres psql -U postgres -c ...`).
5. Point the application at it: in `api-go/.env` and `api-go/.env.example` set `DATABASE_URL=postgres://postgres@127.0.0.1:5433/ulams_port`. Find in the bundled docs how the test suite chooses its database and make the tests use `ulams_port_test` on port 5433. The gate script exports nothing, so the configuration must live in files inside `api-go/` that are committed (not only in an ignored `.env`).
6. Run the migrations that ship with the scaffold and make `go build ./...`, `go vet ./...` and `go test ./...` pass inside `api-go/`.
7. Remove the Inertia/React frontend parts if they can be removed cleanly without breaking the build; this application is a JSON API only. If removal is risky, leave them and note it in `port/LARAVEL-GO-NOTES.md` under "Open points".

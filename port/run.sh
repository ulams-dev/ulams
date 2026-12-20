#!/usr/bin/env bash
# Unattended loop for the Go port. Current phase: package inventories.
# State lives in port/state and port/packages; the loop can be killed and restarted at any point.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT"
export PATH="$HOME/sdk/go/bin:$HOME/sdk/node/bin:$HOME/go/bin:$PATH"
MODEL_URL="${MODEL_URL:-http://127.0.0.1:8090/v1/models}"
MAX_ATTEMPTS="${MAX_ATTEMPTS:-3}"
TASK_TIMEOUT="${TASK_TIMEOUT:-60m}"
HEADINGS=("Summary" "Routes" "Models" "Migrations" "Services" "Events, listeners, jobs, commands, schedule" "Cross-package dependencies" "Third-party libraries" "Config, settings, permissions, translations" "Tests" "Proposed task split" "Unknowns")
mkdir -p port/logs port/state port/www

log() { echo "$(date -Is) $*" >> port/logs/loop.log; }

wait_for_model() {
  local d=30
  until curl -sf -m 8 "$MODEL_URL" >/dev/null; do
    echo "waiting for the model" > port/state/current
    log "model not answering, retry in ${d}s"
    sleep "$d"; d=$(( d * 2 > 1800 ? 1800 : d * 2 ))
  done
}

missing() { # prints what an inventory lacks; empty output means valid
  local f="port/packages/$1/inventory.md" h
  [ -f "$f" ] || { echo "file not written"; return; }
  for h in "${HEADINGS[@]}"; do grep -qF "## $h" "$f" || echo "section '## $h'"; done
  grep -q '^INVENTORY-COMPLETE' "$f" || echo "final line INVENTORY-COMPLETE"
}

next_pkg() {
  local p a
  while read -r p; do
    [ -z "$p" ] && continue
    [ -z "$(missing "$p")" ] && continue
    a=$(cat "port/state/$p.attempts" 2>/dev/null || echo 0)
    [ "$a" -ge "$MAX_ATTEMPTS" ] && continue
    echo "$p"; return
  done < port/packages.txt
}

log "loop started"
while true; do
  wait_for_model
  pkg=$(next_pkg)
  if [ -z "$pkg" ]; then echo "idle: queue empty" > port/state/current; sleep 300; continue; fi

  a=$(( $(cat "port/state/$pkg.attempts" 2>/dev/null || echo 0) + 1 ))
  echo "$a" > "port/state/$pkg.attempts"
  echo "$pkg: inventory, attempt $a" > port/state/current
  date +%s > "port/state/$pkg.start"; rm -f "port/state/$pkg.end"
  mkdir -p "port/packages/$pkg"

  files=$(cd "api/packages/$pkg" && find . -name '*.php' -not -path './vendor/*' -print0 | xargs -0 wc -l | sort -k2)
  prompt="$(sed "s/{{PKG}}/$pkg/g" port/prompts/inventory.md)

PHP files of the package with line counts:
$files"
  if [ "$a" -gt 1 ]; then
    prompt="$prompt

A previous attempt did not pass validation. Missing: $(missing "$pkg" | tr '\n' ';'). If the inventory file exists, read it and complete it instead of starting over."
  fi

  out="port/logs/$pkg.$a.jsonl"; echo "$out" > port/state/current.log
  log "start $pkg attempt $a"
  timeout "$TASK_TIMEOUT" qwen -p "$prompt" --approval-mode auto-edit --max-session-turns 80 -o stream-json > "$out" 2> "port/logs/$pkg.$a.err"
  rc=$?
  date +%s > "port/state/$pkg.end"; echo "$rc" > "port/state/$pkg.rc"

  m=$(missing "$pkg")
  if [ -z "$m" ]; then
    log "done $pkg (rc $rc)"
    git add "port/packages/$pkg" && git commit -q -m "docs(port): inventory of $pkg" || log "commit failed for $pkg"
  else
    log "invalid $pkg attempt $a (rc $rc): $(echo "$m" | tr '\n' ';')"
    if [ "$a" -ge "$MAX_ATTEMPTS" ]; then
      echo "- $pkg, inventory: parked after $a attempts (exit $rc). Missing: $(echo "$m" | tr '\n' ';')" >> port/parked.md
      log "parked $pkg"
    fi
  fi
done

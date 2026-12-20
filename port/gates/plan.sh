#!/usr/bin/env bash
# Gate for a package plan task: plan.sh <6-digit prefix base, e.g. 1010>
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"
n=0
for f in port/tasks/"$1"[0-9][0-9]-*.md; do
  [ -e "$f" ] || continue
  case "$(basename "$f")" in "$1"00-*) continue;; esac
  n=$((n+1))
  sed '/^---$/q' "$f" | grep -q '^gate:' || { echo "$f has no gate: header"; exit 1; }
  grep -q '^---$' "$f" || { echo "$f has no --- separator"; exit 1; }
  [ "$(sed '1,/^---$/d' "$f" | wc -l)" -ge 8 ] || { echo "$f has almost no body"; exit 1; }
done
[ "$n" -ge 2 ] || { echo "expected at least 2 task files port/tasks/$1NN-*.md, found $n"; exit 1; }
ls port/tasks/"$1"99-*.md >/dev/null 2>&1 || { echo "the review task port/tasks/$199-<package>-review.md is missing"; exit 1; }

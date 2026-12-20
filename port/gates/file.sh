#!/usr/bin/env bash
# Gate for documents: file.sh <path> <marker> [min lines]
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"
[ -f "$1" ] || { echo "$1 was not written"; exit 1; }
grep -qF "$2" "$1" || { echo "$1 does not contain the marker $2"; exit 1; }
[ "$(wc -l < "$1")" -ge "${3:-20}" ] || { echo "$1 is shorter than ${3:-20} lines"; exit 1; }

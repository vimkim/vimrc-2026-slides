#!/usr/bin/env bash
set -euo pipefail

allow_dirty=0
if [ "${1:-}" = "--allow-dirty" ]; then
  allow_dirty=1
elif [ "$#" -gt 0 ]; then
  echo "Usage: $0 [--allow-dirty]" >&2
  exit 2
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "Error: gh CLI is required to trigger workflow_dispatch." >&2
  exit 1
fi

if [ "$allow_dirty" -eq 0 ]; then
  if ! git diff --quiet || ! git diff --cached --quiet; then
    echo "Error: uncommitted tracked changes exist. Commit & push first, or pass --allow-dirty." >&2
    exit 1
  fi
fi

git fetch origin main --quiet
local_head="$(git rev-parse HEAD)"
remote_head="$(git rev-parse origin/main)"

if [ "$allow_dirty" -eq 0 ] && [ "$local_head" != "$remote_head" ]; then
  echo "Error: HEAD ($local_head) does not match origin/main ($remote_head)." >&2
  echo "Push main first (git push origin main) so GitHub Pages publishes your latest commit." >&2
  exit 1
fi

echo "▶ Dispatching deploy.yml for origin/main ($(git log -1 --oneline origin/main))"
gh workflow run deploy.yml --ref main

echo "✓ Dispatched. Pages URL: https://vimkim.github.io/vimrc-2026-slides/"
echo "  Check progress: gh run list --workflow=deploy.yml --limit 3"

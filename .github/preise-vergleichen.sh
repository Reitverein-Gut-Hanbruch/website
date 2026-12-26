#!/usr/bin/env bash
# Vergleicht die Preise der App ($1) mit denen, die auf der Website stehen ($2).
# Gibt "neu <Prüfsumme>" aus, wenn sie sich unterscheiden, sonst "gleich".
# Antwortet die App nicht, bleibt die Website, wie sie ist.
set -euo pipefail

prices() {
  curl -fsS --max-time 30 --retry 2 -H "Cache-Control: no-cache" "$1" | jq -cS '[.prices[] | {id, cents, next}] | sort_by(.id)'
}

if ! app=$(prices "$1") || [ "$app" = "[]" ]; then
  echo "::warning::Die App liefert gerade keine Preise. Die Website bleibt, wie sie ist." >&2
  echo gleich
  exit 0
fi
# Eine Website ohne diese Liste stammt aus der Zeit davor.
site=$(prices "$2?$RANDOM" 2>/dev/null || true)
if [ "$app" = "$site" ]; then
  echo gleich
else
  echo "neu $(printf '%s|%s' "$app" "$site" | sha256sum | cut -c1-16)"
fi

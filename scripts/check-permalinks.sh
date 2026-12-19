#!/usr/bin/env bash
# Compares the pages in dist/ with the URLs of the original WordPress-era site
# (astrowindseven build). Run after `npm run build`. Any difference is a permalink change.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d dist ] || { echo "dist/ not found: run 'npm run build' first"; exit 1; }
(cd dist && find . -name index.html | sed 's#/index.html##; s#^\.$#/#; s#^\./#/#' | sort) > /tmp/permalinks-now.txt
if diff scripts/permalinks-baseline.txt /tmp/permalinks-now.txt; then
  echo "Permalinks identical to baseline ($(wc -l < /tmp/permalinks-now.txt) pages)."
else
  echo "Permalinks differ from baseline (see diff above)."; exit 1
fi

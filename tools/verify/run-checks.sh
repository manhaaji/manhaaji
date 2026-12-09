#!/bin/sh
# Run before every push. Table check is blocking; equation check is advisory.
# Usage: tools/verify/run-checks.sh [file.js ...]   (default: data files changed vs origin/main)
set -e
cd "$(dirname "$0")/../.."
if [ "$#" -gt 0 ]; then FILES="$*"; else
  FILES=$(git diff --name-only origin/main -- data | grep '\.js$' || true)
fi
if [ -z "$FILES" ]; then echo "run-checks: no data files changed"; exit 0; fi
echo "run-checks: $FILES"
node tools/verify/table-check.js $FILES
node tools/verify/equation-check.js $FILES || true
# Revision pages (window.revisionData) are a separate shape; equation-check skips them.
REVFILES=$(printf '%s\n' $FILES | grep '_revision\.js$' || true)
if [ -n "$REVFILES" ]; then node tools/verify/revision-check.js $REVFILES || true; fi
if [ -n "$REVFILES" ]; then node tools/verify/revision-integrity.js $REVFILES || true; fi
if [ -n "$REVFILES" ]; then node tools/verify/revision-mcq-numeric.js $REVFILES || true; fi

#!/bin/sh
# Installs this repo's git hooks into .git/hooks. Run once after cloning.
set -e
cd "$(dirname "$0")/../.."
cp tools/verify/pre-push .git/hooks/pre-push
chmod +x .git/hooks/pre-push
echo "installed .git/hooks/pre-push (table-check gate before every push)"

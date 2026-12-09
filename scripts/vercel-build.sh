#!/bin/sh
set -e
dir="$PWD"
while [ "$dir" != "/" ] && [ ! -f "$dir/pnpm-workspace.yaml" ]; do
  dir=$(dirname "$dir")
done
if [ ! -f "$dir/pnpm-workspace.yaml" ]; then
  echo "pnpm-workspace.yaml introuvable depuis $PWD" >&2
  exit 1
fi
cd "$dir" || exit 1
echo "Build workspace: $dir"
npx --yes pnpm@10.32.1 --filter @tekanakoin/database generate || true
npx --yes pnpm@10.32.1 --filter @tekanakoin/web exec next build
echo "Next output: $dir/apps/web/.next"

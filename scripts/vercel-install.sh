#!/bin/sh
set -eu
dir="$PWD"
while [ "$dir" != "/" ] && [ ! -f "$dir/pnpm-workspace.yaml" ]; do
  dir=$(dirname "$dir")
done
if [ ! -f "$dir/pnpm-workspace.yaml" ]; then
  echo "pnpm-workspace.yaml introuvable depuis $PWD" >&2
  exit 1
fi
cd "$dir"
echo "Install workspace: $dir"
if corepack enable && corepack prepare pnpm@10.32.1 --activate; then
  pnpm install --frozen-lockfile
else
  npm install -g pnpm@10.32.1
  pnpm install --frozen-lockfile
fi

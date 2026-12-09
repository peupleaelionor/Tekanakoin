#!/bin/sh
dir="$PWD"
while [ "$dir" != "/" ] && [ ! -f "$dir/pnpm-workspace.yaml" ]; do
  dir=$(dirname "$dir")
done
if [ ! -f "$dir/pnpm-workspace.yaml" ]; then
  echo "pnpm-workspace.yaml introuvable depuis $PWD" >&2
  exit 1
fi
cd "$dir" || exit 1
echo "Install workspace: $dir"
npx --yes pnpm@10.32.1 install --frozen-lockfile || npx --yes pnpm@10.32.1 install

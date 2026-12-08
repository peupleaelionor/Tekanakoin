import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(here, "..");
const src = path.join(appDir, "out");

function workspaceRoot(start) {
  let dir = start;
  while (dir !== path.dirname(dir)) {
    if (existsSync(path.join(dir, "pnpm-workspace.yaml"))) return dir;
    dir = path.dirname(dir);
  }
  return path.resolve(appDir, "../..");
}

if (!existsSync(path.join(src, "index.html"))) {
  console.error("Static export missing:", src);
  process.exit(1);
}

const root = workspaceRoot(appDir);
const targets = [path.join(root, "out"), path.join(root, "apps/web/out")];

for (const dest of targets) {
  if (path.resolve(dest) === path.resolve(src)) continue;
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
  console.log("mirrored", src, "->", dest);
}

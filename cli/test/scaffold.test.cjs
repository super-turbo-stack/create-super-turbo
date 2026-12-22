const { test } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { existsSync, mkdtempSync, readFileSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

test("scaffold apps under a path containing .ejs without running Git or installing", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "scaffold.ejs-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  execFileSync(process.execPath, [
    join(__dirname, "../dist/index.js"), "demo", "--pnpm", "--react", "--next",
    "--express", "--noGit", "--noInstall",
  ], { cwd, stdio: "pipe" });
  const root = join(cwd, "demo");
  const manifest = (dir) => JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"));
  assert.match(manifest(".").packageManager, /^pnpm@10\./);
  assert.ok(manifest("apps/react-app").dependencies.recoil);
  assert.equal(manifest("apps/next-app").dependencies.recoil, undefined);
  assert.ok(manifest("apps/express-app").dependencies.express);
  assert.ok(existsSync(join(root, "pnpm-workspace.yaml")));
  assert.ok(!existsSync(join(root, ".git")));
  assert.ok(!existsSync(join(root, "node_modules")));
});

import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../..");
const relOut = "workers/download-tracker/public/azconsent-0.1.0.tar.gz";
const out = resolve(root, relOut);

function git(args, opts = {}) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", ...opts });
}

const porcelain = git(["status", "--porcelain", "--untracked-files=all"]);
const blockers = [];
for (const line of porcelain.split("\n")) {
  if (!line) continue;
  const path = line.slice(3).split(" -> ").pop();
  if (path === relOut) continue;
  blockers.push(line);
}
if (blockers.length) {
  console.error("pack-archive: refusing to pack a dirty worktree. Commit or stash changes other than the archive.");
  console.error(blockers.join("\n"));
  process.exit(1);
}

execFileSync(
  "git",
  [
    "archive",
    "--format=tar.gz",
    "--prefix=azconsent-0.1.0/",
    `--output=${out}`,
    "HEAD",
    "--",
    ".",
    `:(exclude)${relOut}`,
    ":(exclude)package-lock.json",
    ":(exclude)**/package-lock.json",
  ],
  { cwd: root, stdio: "inherit" },
);

console.log(out);

#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const execute = args.includes("--execute");
const push = args.includes("--push");
const files = args.filter((arg) => !arg.startsWith("--"));
const projectRoot = process.cwd();

if (args.includes("--help") || files.length === 0) {
  console.log([
    "Usage: node scripts/codex-publish-pipeline.mjs [--execute] [--push] <file-or-dir ...>",
    "",
    "Dry-run by default. Execute runs privacy scan and publish trace. Push requires --execute --push.",
  ].join("\n"));
  process.exit(files.length === 0 ? 1 : 0);
}

function run(cmd, cmdArgs) {
  return spawnSync(cmd, cmdArgs, { cwd: projectRoot, encoding: "utf8" });
}

const trace = path.join(projectRoot, "scripts", "github-publish-trace.sh");
const result = {
  mode: execute ? "execute" : "dry-run",
  push,
  files,
  checks: [],
};

for (const file of files) {
  result.checks.push({ name: "file_exists", file, ok: fs.existsSync(path.resolve(file)) });
}
result.checks.push({ name: "publish_trace_script", file: trace, ok: fs.existsSync(trace) });

const privacy = run("node", ["scripts/codex-privacy-scan.mjs", ...files]);
result.privacyScan = { status: privacy.status, stdout: privacy.stdout ? JSON.parse(privacy.stdout) : null };

if (privacy.status !== 0) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(2);
}

if (!execute) {
  result.next = "rerun with --execute after reviewing dry-run output";
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

const traceArgs = push ? ["--", ...files] : ["--", ...files];
const publish = run("zsh", ["scripts/github-publish-trace.sh", ...traceArgs]);
result.publishTrace = { status: publish.status, stdout: publish.stdout, stderr: publish.stderr };
console.log(JSON.stringify(result, null, 2));
if (publish.status !== 0) process.exit(publish.status);

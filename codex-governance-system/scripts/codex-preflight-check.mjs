#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const json = args.includes("--json");
const soft = args.includes("--soft");
const projectRoot = process.cwd();
const home = process.env.HOME || "";
const skillRoot = process.env.CODEX_SKILLS || path.join(home, ".codex", "skills");
const vault = process.env.OBSIDIAN_VAULT || path.join(home, "Library", "Mobile Documents", "iCloud~md~obsidian", "Documents", "Obsidian Vault");

function exists(file) {
  return fs.existsSync(file);
}

function commandOk(cmd, cmdArgs = ["--version"]) {
  const res = spawnSync(cmd, cmdArgs, { encoding: "utf8" });
  return res.status === 0;
}

const checks = [
  { name: "AGENTS.md", level: "high", ok: exists(path.join(projectRoot, "AGENTS.md")), detail: "project rule file" },
  { name: "outputs_dir", level: "medium", ok: exists(path.join(projectRoot, "outputs")), detail: "project outputs directory" },
  { name: "privacy_dictionary", level: "medium", ok: exists(path.join(projectRoot, "config", "codex-privacy-dictionary-2026-06-12-1.0.json")), detail: "privacy dictionary" },
  { name: "privacy_scan_script", level: "high", ok: exists(path.join(projectRoot, "scripts", "codex-privacy-scan.mjs")), detail: "publish privacy scan" },
  { name: "publish_trace_script", level: "high", ok: exists(path.join(projectRoot, "scripts", "github-publish-trace.sh")), detail: "publish trace entry" },
  { name: "obsidian_vault", level: "medium", ok: exists(vault), detail: "Obsidian vault path from env/default" },
  { name: "governance_skill", level: "medium", ok: exists(path.join(skillRoot, "codex-workflow-governance", "SKILL.md")), detail: "global governance skill" },
  { name: "git_command", level: "medium", ok: commandOk("git"), detail: "git CLI available" },
  { name: "node_command", level: "high", ok: commandOk("node", ["--version"]), detail: "node CLI available" },
];

const result = {
  projectRoot,
  checks,
  highFailures: checks.filter((c) => !c.ok && c.level === "high").length,
  mediumFailures: checks.filter((c) => !c.ok && c.level === "medium").length,
};

if (json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  for (const c of checks) {
    console.log(`${c.ok ? "OK" : "FAIL"} ${c.level} ${c.name} - ${c.detail}`);
  }
}

if (!soft && result.highFailures > 0) process.exit(2);

#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const sourceAgents = process.env.CODEX_AGENTS_TEMPLATE || path.join(projectRoot, "AGENTS.md");
const target = process.argv[2];

if (!target || process.argv.includes("--help")) {
  console.log("Usage: node scripts/codex-project-bootstrap.mjs <project-dir>");
  process.exit(target ? 0 : 1);
}

const projectDir = path.resolve(target);
fs.mkdirSync(projectDir, { recursive: true });
fs.mkdirSync(path.join(projectDir, "outputs"), { recursive: true });

const targetAgents = path.join(projectDir, "AGENTS.md");
if (!fs.existsSync(targetAgents)) {
  fs.copyFileSync(sourceAgents, targetAgents);
  console.log(JSON.stringify({ action: "created", file: targetAgents }, null, 2));
} else {
  console.log(JSON.stringify({ action: "exists", file: targetAgents }, null, 2));
}

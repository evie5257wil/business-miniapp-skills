#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const today = new Date().toISOString().slice(0, 10);
const home = process.env.HOME || "";
const vault = process.env.OBSIDIAN_VAULT || path.join(home, "Library", "Mobile Documents", "iCloud~md~obsidian", "Documents", "Obsidian Vault");
const syncLog = process.env.OBSIDIAN_SYNC_LOG || path.join(vault, "11_Codex同步记录.md");
const skillRoot = process.env.CODEX_SKILLS || path.join(home, ".codex", "skills");
const out = path.join(process.cwd(), "outputs", `Codex Skills使用统计-${today}-1.0.md`);
const dryRun = process.argv.includes("--dry-run");

const skillNames = fs.existsSync(skillRoot)
  ? fs.readdirSync(skillRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];
const corpus = fs.existsSync(syncLog) ? fs.readFileSync(syncLog, "utf8") : "";
const rows = skillNames.map((name) => ({
  name,
  mentions: (corpus.match(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length,
}));
rows.sort((a, b) => b.mentions - a.mentions || a.name.localeCompare(b.name));

const body = [
  "---",
  `task_id: codex-skill-usage-review-${today}`,
  `date: ${today}`,
  "version: 1.0",
  "status: completed",
  "source: scripts/codex-skill-usage-review.mjs",
  "classification: log/index",
  "sanitized: true",
  "obsidian_synced: false",
  "github_published: false",
  "related_files:",
  "  - <OBSIDIAN_SYNC_LOG>",
  "---",
  "",
  `# Codex Skills 使用统计-${today}-1.0`,
  "",
  "| Skill | 同步记录提及次数 | 建议 |",
  "| --- | ---: | --- |",
  ...rows.map((r) => `| \`${r.name}\` | ${r.mentions} | ${r.mentions >= 3 ? "保留/优化" : "观察"} |`),
  "",
].join("\n");

if (dryRun) {
  console.log(JSON.stringify({ out, skills: rows.length, dryRun: true }, null, 2));
} else {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body, "utf8");
  console.log(JSON.stringify({ out, skills: rows.length }, null, 2));
}

#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const home = process.env.HOME || "";
const defaultProject = process.env.CODEX_WORKFLOW_PROJECT || process.cwd();
const args = process.argv.slice(2);
const positional = args.filter((arg) => !arg.startsWith("--"));
const csv = positional[0] || process.env.CODEX_FILE_INVENTORY || path.join(defaultProject, "outputs", "Codex本地文件总清单-2026-06-11-1.0.csv");
const vault = process.env.OBSIDIAN_VAULT || path.join(home, "Library", "Mobile Documents", "iCloud~md~obsidian", "Documents", "Obsidian Vault");
const today = new Date().toISOString().slice(0, 10);
const out = path.join(vault, `Codex旧文件状态索引-${today}-1.0.md`);
const dryRun = args.includes("--dry-run");

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], n = text[i + 1];
    if (q) {
      if (c === '"' && n === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else {
      if (c === '"') q = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
      else if (c !== "\r") field += c;
    }
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const header = rows.shift() || [];
  return rows.filter((r) => r.length === header.length).map((r) => Object.fromEntries(header.map((h, i) => [h, r[i]])));
}

if (!fs.existsSync(csv)) {
  console.error(`CSV not found: ${csv}`);
  process.exit(2);
}

const rows = parseCsv(fs.readFileSync(csv, "utf8"));
const oldRows = rows.filter((r) => (r.mtime || "").slice(0, 10) <= "2026-06-11");
function statusOf(r) {
  if (["SKILL.md", "AGENTS.md", "README.md"].includes(r.basename)) return "有效";
  if (r.date_issue === "missing-date") return "待确认";
  if ((r.path || "").includes("/outputs/") || r.type === "obsidian-note") return "历史";
  return "历史";
}
const counts = {};
for (const r of oldRows) counts[statusOf(r)] = (counts[statusOf(r)] || 0) + 1;
const preview = oldRows.slice(0, 300).map((r) => `| ${statusOf(r)} | ${r.type} | ${r.mtime.slice(0, 10)} | \`${r.path}\` |`);
const body = [
  "---",
  `task_id: codex-old-file-status-${today}`,
  `date: ${today}`,
  "version: 1.0",
  "status: completed",
  "source: scripts/codex-old-file-status-index.mjs",
  "classification: log/index",
  "sanitized: true",
  "obsidian_synced: true",
  "github_published: false",
  "related_files:",
  `  - ${csv}`,
  "---",
  "",
  `# Codex 旧文件状态索引-${today}-1.0`,
  "",
  "## 统计",
  "",
  `- 旧文件纳入数：${oldRows.length}`,
  `- 有效：${counts["有效"] || 0}`,
  `- 历史：${counts["历史"] || 0}`,
  `- 待确认：${counts["待确认"] || 0}`,
  `- 废弃但不删：${counts["废弃但不删"] || 0}`,
  "",
  "## 规则",
  "",
  "- 旧文件不批量改名。",
  "- 旧文件如需移动、改名、替换链接，先生成映射表并由用户确认。",
  "- 本索引是状态入口，不是删除依据。",
  "",
  "## 预览（前 300 项）",
  "",
  "| 状态 | 类型 | 修改日期 | 文件 |",
  "| --- | --- | --- | --- |",
  ...preview,
  "",
].join("\n");

if (dryRun) {
  console.log(JSON.stringify({ out, count: oldRows.length, counts, dryRun: true }, null, 2));
} else {
  fs.writeFileSync(out, body, "utf8");
  console.log(JSON.stringify({ out, count: oldRows.length, counts }, null, 2));
}

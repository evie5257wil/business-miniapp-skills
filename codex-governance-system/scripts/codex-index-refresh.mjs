#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const today = new Date().toISOString().slice(0, 10);
const home = process.env.HOME || "";
const args = process.argv.slice(2);
const positional = args.filter((arg) => !arg.startsWith("--"));
const root = positional[0] || process.env.CODEX_ROOT || path.join(home, "Documents", "Codex");
const vault = process.env.OBSIDIAN_VAULT || path.join(home, "Library", "Mobile Documents", "iCloud~md~obsidian", "Documents", "Obsidian Vault");
const out = path.join(vault, `Codex增量索引刷新-${today}-1.0.md`);
const dryRun = args.includes("--dry-run");
const maxFiles = Number(process.env.CODEX_INDEX_MAX_FILES || 20000);
const skip = new Set([".git", "node_modules", ".DS_Store"]);
const rows = [];

function walk(dir) {
  if (rows.length >= maxFiles) return;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const ent of entries) {
    if (rows.length >= maxFiles) break;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!skip.has(ent.name)) walk(p);
    } else if (ent.isFile()) {
      let st;
      try { st = fs.statSync(p); } catch { continue; }
      rows.push({ path: p, mtime: st.mtime.toISOString().slice(0, 10), size: st.size });
    }
  }
}

walk(root);
const recent = rows.sort((a, b) => b.mtime.localeCompare(a.mtime)).slice(0, 300);
const body = [
  "---",
  `task_id: codex-index-refresh-${today}`,
  `date: ${today}`,
  "version: 1.0",
  "status: completed",
  "source: scripts/codex-index-refresh.mjs",
  "classification: log/index",
  "sanitized: true",
  "obsidian_synced: true",
  "github_published: false",
  "related_files:",
  `  - ${root}`,
  "---",
  "",
  `# Codex 增量索引刷新-${today}-1.0`,
  "",
  `- 扫描根路径：\`${root}\``,
  `- 扫描文件数上限：${maxFiles}`,
  `- 实际纳入文件数：${rows.length}`,
  "",
  "| 修改日期 | 文件 | 大小 |",
  "| --- | --- | ---: |",
  ...recent.map((r) => `| ${r.mtime} | \`${r.path}\` | ${r.size} |`),
  "",
].join("\n");

if (dryRun) {
  console.log(JSON.stringify({ out, count: rows.length, dryRun: true }, null, 2));
} else {
  fs.writeFileSync(out, body, "utf8");
  console.log(JSON.stringify({ out, count: rows.length }, null, 2));
}

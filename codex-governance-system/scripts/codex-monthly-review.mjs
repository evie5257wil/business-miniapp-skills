#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const today = new Date().toISOString().slice(0, 10);
const home = process.env.HOME || "";
const vault = process.env.OBSIDIAN_VAULT || path.join(home, "Library", "Mobile Documents", "iCloud~md~obsidian", "Documents", "Obsidian Vault");
const out = path.join(vault, `Codex工作流月度复盘-${today}-1.0.md`);
const dryRun = process.argv.includes("--dry-run");
const body = [
  "---",
  `task_id: codex-monthly-review-${today}`,
  `date: ${today}`,
  "version: 1.0",
  "status: draft",
  "source: scripts/codex-monthly-review.mjs",
  "classification: log/index",
  "sanitized: true",
  "obsidian_synced: true",
  "github_published: false",
  "related_files:",
  `  - ${path.join(vault, "Codex重复流程Skills候选清单-2026-06-11-1.0.md")}`,
  `  - ${path.join(vault, "11_Codex同步记录.md")}`,
  "---",
  "",
  `# Codex 工作流月度复盘-${today}-1.0`,
  "",
  "## 复盘问题",
  "",
  "1. 哪些 skills 本月真实使用超过 3 次？",
  "2. 哪些 skills 没有使用，是否保留、合并或降级为文档？",
  "3. 哪些失败类型出现最多？",
  "4. 哪些 Obsidian 索引已经过期？",
  "5. 哪些 GitHub 上传需要补留痕或脱敏？",
  "6. 哪些真实工作模板已经足够稳定，可以做成专属业务 skill？",
  "",
  "## 处理结论",
  "",
  "| 类型 | 结论 | 后续动作 |",
  "| --- | --- | --- |",
  "| skills | 待填写 | 待填写 |",
  "| Obsidian | 待填写 | 待填写 |",
  "| GitHub | 待填写 | 待填写 |",
  "| 失败留痕 | 待填写 | 待填写 |",
  "| 业务模板 | 待填写 | 待填写 |",
  "",
].join("\n");

if (dryRun) {
  console.log(JSON.stringify({ out, dryRun: true }, null, 2));
} else {
  fs.writeFileSync(out, body, "utf8");
  console.log(JSON.stringify({ out }, null, 2));
}

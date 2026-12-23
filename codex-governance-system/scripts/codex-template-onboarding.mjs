#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const today = new Date().toISOString().slice(0, 10);
const out = path.join(process.cwd(), "outputs", `Codex真实工作模板接入表-${today}-1.0.md`);
const dryRun = process.argv.includes("--dry-run");
const body = [
  "---",
  `task_id: codex-template-onboarding-${today}`,
  `date: ${today}`,
  "version: 1.0",
  "status: waiting-for-user-input",
  "source: scripts/codex-template-onboarding.mjs",
  "classification: work/internal",
  "sanitized: true",
  "obsidian_synced: false",
  "github_published: false",
  "related_files:",
  "  - <OBSIDIAN_MEMORY_INDEX>",
  "---",
  "",
  `# Codex 真实工作模板接入表-${today}-1.0`,
  "",
  "## 填写规则",
  "",
  "每个真实工作模板填一组。未填完整前，不创建业务专属 skill。",
  "",
  "## 模板 1",
  "",
  "| 字段 | 内容 |",
  "| --- | --- |",
  "| 模板名称 |  |",
  "| 触发条件 |  |",
  "| 前置条件 |  |",
  "| 变量字段 |  |",
  "| 分支规则 |  |",
  "| 固定输出 |  |",
  "| 人工确认点 |  |",
  "| 自动化项 |  |",
  "| 失败回退 |  |",
  "| 脱敏要求 |  |",
  "",
  "## 转换判断",
  "",
  "| 判断项 | 是否满足 |",
  "| --- | --- |",
  "| 真实任务重复出现 3 次以上 |  |",
  "| 触发条件稳定 |  |",
  "| 输入字段明确 |  |",
  "| 输出格式稳定 |  |",
  "| 风险边界清楚 |  |",
  "| 能明显减少重复沟通 |  |",
  "",
].join("\n");

if (dryRun) {
  console.log(JSON.stringify({ out, dryRun: true }, null, 2));
} else {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body, "utf8");
  console.log(JSON.stringify({ out }, null, 2));
}

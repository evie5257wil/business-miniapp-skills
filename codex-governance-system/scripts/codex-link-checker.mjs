#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const positional = args.filter((arg) => !arg.startsWith("--"));
const roots = positional.length ? positional : [process.cwd()];
const today = new Date().toISOString().slice(0, 10);
const output = path.join(process.cwd(), "outputs", `Codex链接健康检查-${today}-1.0.md`);
const skipDirs = new Set([".git", "node_modules"]);
const skipFilePrefixes = [
  "Codex本地文件扫描报告-",
  "Codex链接健康检查-",
];
const findings = [];

function displayPath(file) {
  const full = path.resolve(file);
  const rel = path.relative(process.cwd(), full);
  if (!rel.startsWith("..") && !path.isAbsolute(rel)) return rel || ".";
  return "<EXTERNAL_PATH>";
}

function walk(dir, files = []) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return files; }
  for (const ent of entries) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!skipDirs.has(ent.name)) walk(p, files);
    } else if (
      ent.isFile()
      && ent.name.endsWith(".md")
      && !skipFilePrefixes.some((prefix) => ent.name.startsWith(prefix))
    ) {
      files.push(p);
    }
  }
  return files;
}

function stripLineTarget(target) {
  return target.replace(/:\d+(?::\d+)?$/, "");
}

function checkFile(file) {
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const mdLinks = [...line.matchAll(/\[[^\]]+\]\((<[^>]+>|[^)]+)\)/g)];
    for (const match of mdLinks) {
      let target = match[1].replace(/^<|>$/g, "");
      if (/^https?:\/\//.test(target) || target.startsWith("#")) continue;
      if (target.includes("<OBSIDIAN_") || target.includes("<OLD_OBSIDIAN")) continue;
      if (target.startsWith("/")) {
        const clean = stripLineTarget(target);
        if (!fs.existsSync(clean)) findings.push({ type: "broken_absolute_link", file, line: i + 1, target });
      }
    }
    const oldPath = /\/Users\/[^/\s`|]+\/Documents\/Obsidian Vault/.test(line);
    if (oldPath) findings.push({ type: "old_obsidian_path", file, line: i + 1, target: line.trim().slice(0, 180) });
  }
}

for (const root of roots) {
  for (const file of walk(path.resolve(root))) checkFile(file);
}

const body = [
  "---",
  `task_id: codex-link-check-${today}`,
  `date: ${today}`,
  "version: 1.0",
  "status: completed",
  "source: scripts/codex-link-checker.mjs",
  "classification: work/internal",
  "sanitized: false",
  "obsidian_synced: false",
  "github_published: false",
  "related_files:",
  ...roots.map((root) => `  - ${displayPath(root)}`),
  "---",
  "",
  `# Codex 链接健康检查-${today}-1.0`,
  "",
  `- 检查根路径数：${roots.length}`,
  `- 发现问题数：${findings.length}`,
  "",
  "| 类型 | 文件 | 行 | 目标 |",
  "| --- | --- | ---: | --- |",
  ...findings.slice(0, 500).map((f) => `| ${f.type} | \`${displayPath(f.file)}\` | ${f.line} | \`${String(f.target).replace(/\|/g, "\\|")}\` |`),
  "",
].join("\n");

if (dryRun) {
  console.log(JSON.stringify({ output, findings: findings.length, dryRun: true }, null, 2));
} else {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, body, "utf8");
  console.log(JSON.stringify({ output, findings: findings.length }, null, 2));
}

if (findings.length) process.exitCode = 1;

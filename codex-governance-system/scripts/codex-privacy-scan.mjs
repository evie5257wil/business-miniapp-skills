#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const help = args.includes("--help") || args.length === 0;
const strict = args.includes("--strict");
const dictionaryArg = args.find((arg) => arg.startsWith("--dictionary="));
const inputs = args.filter((arg) => !arg.startsWith("--"));
const skipDirs = new Set([".git", "node_modules", ".svn", ".hg"]);
const textExts = new Set([
  ".md", ".txt", ".json", ".yaml", ".yml", ".toml", ".sh", ".js", ".mjs",
  ".ts", ".tsx", ".jsx", ".py", ".html", ".css", ".csv", ".xml", ".log",
  ".ini", ".conf", ".env", ".gitignore"
]);

if (help) {
  console.log([
    "Usage: node scripts/codex-privacy-scan.mjs [--strict] <file...>",
    "",
    "Scans publish candidates for obvious secrets and privacy risks.",
    "Exit code 2 means high-risk findings were found.",
  ].join("\n"));
  process.exit(args.length === 0 ? 1 : 0);
}

const rules = [
  { level: "high", name: "github_token", re: /github_pat_[A-Za-z0-9_]{20,}|ghp_[A-Za-z0-9_]{20,}/g },
  { level: "high", name: "openai_api_key", re: /sk-[A-Za-z0-9_-]{20,}/g },
  { level: "high", name: "anthropic_api_key", re: /sk-ant-[A-Za-z0-9_-]{20,}/g },
  { level: "high", name: "private_key", re: /-----BEGIN (RSA |OPENSSH |EC |DSA |)PRIVATE KEY-----/g },
  { level: "high", name: "wechat_app_secret", re: /(appsecret|app_secret|secret)\s*[:=]\s*["']?[A-Za-z0-9_-]{16,}/gi },
  { level: "high", name: "cloud_env_id", re: /(cloudbase|envId|cloud_env|environment_id)\s*[:=]\s*["']?[A-Za-z0-9_-]{8,}/gi },
  { level: "medium", name: "appid_like", re: /(appid|app_id)\s*[:=]\s*["']?[A-Za-z0-9_-]{8,}/gi },
  { level: "medium", name: "internal_ip", re: /\b(10|172\.(1[6-9]|2\d|3[0-1])|192\.168)\.\d{1,3}\.\d{1,3}\b/g },
  { level: "medium", name: "local_sensitive_path", re: /\/Users\/[^/\s`]+\/(Library|Desktop|Documents|Downloads)\/[^\s`)]+/g },
  { level: "medium", name: "env_assignment", re: /\b[A-Z0-9_]*(TOKEN|SECRET|PASSWORD|PASS|KEY)\b\s*=\s*["']?[^"'\s]{6,}/g },
];
const allowedLinePatterns = [
  /security find-generic-password/,
  /x-access-token:\*\*\*/,
];

function loadDictionaryRules() {
  const defaultDictionary = path.join(process.cwd(), "config", "codex-privacy-dictionary-2026-06-12-1.0.json");
  const dictionaryPath = dictionaryArg
    ? dictionaryArg.split("=").slice(1).join("=")
    : (process.env.CODEX_PRIVACY_DICTIONARY || defaultDictionary);
  if (!dictionaryPath || !fs.existsSync(dictionaryPath)) return [];
  const parsed = JSON.parse(fs.readFileSync(dictionaryPath, "utf8"));
  const dictionaryRules = [];
  for (const item of parsed.literals || []) {
    if (!item || !item.term) continue;
    const escaped = String(item.term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    dictionaryRules.push({
      level: item.level || "medium",
      name: item.name || "privacy_dictionary_literal",
      re: new RegExp(escaped, "g"),
    });
  }
  for (const item of parsed.regexes || []) {
    if (!item || !item.pattern) continue;
    dictionaryRules.push({
      level: item.level || "medium",
      name: item.name || "privacy_dictionary_regex",
      re: new RegExp(item.pattern, "g"),
    });
  }
  return dictionaryRules;
}

rules.push(...loadDictionaryRules());

function isTextCandidate(file) {
  const base = path.basename(file);
  const ext = path.extname(file).toLowerCase();
  return textExts.has(ext) || ["SKILL.md", "AGENTS.md", "README.md"].includes(base);
}

function expandInput(input) {
  const full = path.resolve(input);
  if (!fs.existsSync(full)) return { missing: full, files: [] };
  const st = fs.statSync(full);
  if (st.isFile()) return { files: [full] };
  if (!st.isDirectory()) return { files: [] };
  const files = [];
  function walk(dir) {
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of entries) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (!skipDirs.has(ent.name)) walk(p);
      } else if (ent.isFile() && isTextCandidate(p)) {
        files.push(p);
      }
    }
  }
  walk(full);
  return { files };
}

function scanFile(file) {
  const full = path.resolve(file);
  const st = fs.statSync(full);
  if (!st.isFile()) return [];
  if (st.size > 2 * 1024 * 1024) return [{ file: full, level: "medium", name: "large_file_skipped", line: 0, excerpt: `${st.size} bytes` }];
  const text = fs.readFileSync(full, "utf8");
  const lines = text.split(/\r?\n/);
  const findings = [];
  for (let i = 0; i < lines.length; i++) {
    if (allowedLinePatterns.some((pattern) => pattern.test(lines[i]))) continue;
    for (const rule of rules) {
      rule.re.lastIndex = 0;
      if (rule.re.test(lines[i])) {
        findings.push({
          file: full,
          level: rule.level,
          name: rule.name,
          line: i + 1,
          excerpt: lines[i].slice(0, 180),
        });
      }
    }
  }
  return findings;
}

const expanded = inputs.map(expandInput);
const missing = expanded
  .filter((item) => item.missing)
  .map((item) => ({ file: item.missing, level: "high", name: "missing_file", line: 0, excerpt: "file not found" }));
const files = [...new Set(expanded.flatMap((item) => item.files || []))];
const findings = [...missing, ...files.flatMap(scanFile)];
const high = findings.filter((f) => f.level === "high");

console.log(JSON.stringify({
  inputs: inputs.length,
  scanned: files.length,
  findings,
  high: high.length,
  medium: findings.filter((f) => f.level === "medium").length,
  strict,
}, null, 2));

if (high.length || (strict && findings.length)) process.exit(2);

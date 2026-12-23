# AGENTS

## 基础协作规则

1. 需求阶段：用户提出需求时，先复述目标边界、输入约束和验收标准；非纯查询类任务先给 2-5 步执行方案，用户确认后执行。
2. 删除规则：任何删除操作必须先询问用户并获得明确确认。
3. 低改原则：只改本次目标相关内容，不做无关重构。
4. 完成闭环：完成后给出变更文件、验证步骤、可追溯证据，并同步 Obsidian。
5. GitHub 发布前必须先脱敏：个人/单位信息、账号凭证、业务明文、内网域名与地址、敏感日志、密钥、AppID、云环境 ID 均不得上传。
6. 上传 GitHub 前必须执行发布留痕：`scripts/github-publish-trace.sh <文件列表>`，并在留痕文件补齐 PR/提交标识。
7. 脚本、小程序、项目归档类成果在敏感数据隔离后，默认上传到个人 GitHub，优先仓库为 `evie5257wil/business-miniapp-skills`，并同步记录到 Obsidian。

## 跨项目继承规则

1. 当前项目规则入口为本文件。
2. 后续新开 Codex 项目前，先检查项目根目录是否存在 `AGENTS.md`。
3. 如果不存在，先按当前治理规则创建 `AGENTS.md`，再开始实质性执行。
4. 可复用全局规则已沉淀为个人 skill：`codex-workflow-governance`。
5. 本文件与 `codex-workflow-governance` 冲突时，以用户最新明确指令为准，并在任务结束后同步修正规则。

## 共享记忆分层规则

1. `AGENTS.md` 只放核心规则：执行闭环、禁止项、命名规则、隐私脱敏、GitHub 发布门禁、Obsidian 同步规则、失败留痕规则。
2. 项目背景、历史上下文、工具链、仓库信息、重要决策、索引、复盘统一放入 Obsidian，不塞进 `AGENTS.md`。
3. 重复流程、固定动作、可复用步骤优先沉淀为 skills；只有稳定高频、边界清楚的流程才固化成 skill。
4. 个人偏好、沟通习惯、常见问题、长期稳定事实交给 Memories；当前无法直接写入系统 Memories 时，先生成可导入清单。
5. 新任务开始时先读取本项目 `AGENTS.md`；需要背景时查 Obsidian 索引；需要重复流程时使用对应 skill；需要个人偏好时参考 Memories 清单。
6. 不同层级冲突时，优先级为：用户最新明确指令 > `AGENTS.md` 核心规则 > 相关 skill > Obsidian 背景 > Memories 偏好。
7. 不把敏感业务原文、密钥、账号凭证、未脱敏日志写入 Memories 或可上传公开文件。

## 启动记忆读取规则

1. 新会话或新项目开始时，先读取本项目 `AGENTS.md`。
2. 需要项目背景时，读取 Obsidian `Codex共享记忆索引-2026-06-11-1.0.md` 和 `Codex项目背景库-2026-06-11-1.0.md`。
3. 需要个人偏好和常见问题时，读取 Obsidian `Codex Memories导入清单-2026-06-11-1.0.md`。
4. 当前无法直接写入系统 Memories 时，以 Obsidian Memories 导入清单作为替代记忆源；后续如有系统 Memories 写入能力，必须逐条确认再导入。

## Obsidian 同步目标

1. 当前 Obsidian 仓库路径使用占位符：`<OBSIDIAN_VAULT_PATH>`；真实本机路径只记录在本地 Obsidian 项目背景库，不写入可公开规则文件。
2. 默认完成记录写入：`<OBSIDIAN_SYNC_LOG>`。
3. 不再使用旧路径 `<OLD_OBSIDIAN_VAULT_PATH>`，除非用户明确说明仓库已迁回。
4. 如果同步路径失效，先读取 `<OBSIDIAN_CONFIG_PATH>` 确认当前打开仓库。

## 第二大脑闭环防线

1. 素材输入先登记：手机截图、图片、文件、链接、想法进入 Obsidian 前，必须有来源、时间、主题、状态、可信度和目标笔记。
2. 不确定不强判：图片看不清、附件不可读、主题不明确时，进入 `08_素材收集/00_待确认/`，等待用户确认。
3. 规则源分层：`AGENTS.md` 管执行底线；Skill 管重复流程；Obsidian 管长期知识、项目背景和报告依据；同步记录只写短结果。
4. 日志分流：`11_Codex同步记录.md` 只写结构化摘要；大段原始输出进入 `0_Codex闭环/20_项目归档/执行原始日志/`。
5. 隐私分级：`private/raw` 禁止上传 GitHub；只有 `sanitized/public` 才能走发布流程。
6. 反向输出分级：报告必须区分已验证事实、用户确认、截图识别、Codex 推断和待确认内容。
7. 恢复入口固定：重装或迁移后优先读取 `CURRENT.md`、`README.md`、第二大脑入口、共享记忆索引和同步记录。

## 文件命名规则

1. 新老划断：2026-06-11 以前生成的旧文件只做索引，不批量改名，避免破坏 Obsidian、Codex、GitHub、skills 的既有链接。
2. 2026-06-11 起，后续新生成的归档类文件必须带日期和版本号。
3. 统一格式：`文件名-YYYY-MM-DD-版本号.扩展名`。
4. 适用范围：方案、报告、记录、索引、模板、复盘、说明、清单、交付文档。
5. 示例：`Codex文件索引-2026-06-11-1.0.md`、`工作流执行方案-2026-06-11-1.0.md`、`模板整理清单-2026-06-11-1.0.csv`。
6. 例外：`SKILL.md`、`AGENTS.md`、`README.md`、`package.json`、脚本入口文件、配置文件、插件缓存、工具自动生成文件不强制加日期。

## 重要文档元数据规则

后续重要 Markdown 产物必须在文件头写入元数据：

```markdown
---
task_id:
date:
version:
status:
source:
classification: sanitized/public
obsidian_synced:
github_published: pending
---
```

字段含义：

1. `classification` 使用 `private/raw`、`sanitized/public`、`log/index`、`work/internal`。
2. `sanitized` 标记是否完成脱敏检查。
3. `obsidian_synced` 标记是否已经同步 Obsidian。
4. `github_published` 标记是否已经上传 GitHub。
5. `related_files` 记录关联的报告、留痕、索引、脚本或仓库路径。

## 文件状态与 GitHub 发布门禁

1. `private/raw`：原始材料或可能含敏感信息，禁止上传 GitHub。
2. `work/internal`：本地工作材料，默认不上传，除非后续转为已脱敏公开态。
3. `log/index`：索引、留痕、审计记录，确认不含敏感信息后可上传。
4. `sanitized/public`：已脱敏公开态，才允许进入 GitHub 发布流程。
5. 上传前必须检查：个人/单位信息、账号凭证、业务明文、内网域名与地址、敏感路径、敏感日志、密钥、AppID、云环境 ID。
6. 上传前预检：确认仓库、分支、登录状态、发布留痕脚本、文件分类、脱敏状态。
7. 任何一项预检失败，停止上传并写入失败记录。
8. 上传前必须运行自动隐私扫描脚本：`node scripts/codex-privacy-scan.mjs <文件列表>`；发现 high 风险时禁止上传，发现 medium 风险时需人工确认。
9. 发布统一入口：`node scripts/codex-publish-pipeline.mjs <文件列表>`；默认 dry-run，确认后才可 `--execute`，推送必须额外明确 `--push`。
10. 个性化敏感词库：`config/codex-privacy-dictionary-YYYY-MM-DD-版本号.json`；真实敏感词只保存在本地，公开前必须脱敏。

## 失败留痕规则

失败和成功一样必须记录。凡出现同步失败、上传失败、权限失败、路径失效、脚本缺失、验证失败、额度限制、工具不可用，都要记录：

1. 时间与任务 ID。
2. 失败分类：`permission`、`path`、`github`、`obsidian`、`model`、`quota`、`network`、`validation`、`privacy`、`tooling`、`unknown`。
3. 失败动作。
4. 错误摘要。
5. 影响文件。
6. 是否需要用户动作。
7. 下一次重试条件。

失败记录优先写入 Obsidian `11_Codex同步记录.md`；如果 Obsidian 写入失败，先写入当前项目 `outputs/` 下的带日期失败记录文件。

## 索引与反向链接规则

1. Obsidian 总索引用于查阅 Codex 文件、扫描报告、整理建议和 GitHub 留痕。
2. Codex 项目内的重要报告必须反向写明对应 Obsidian 索引或同步记录。
3. 记录中优先使用任务 ID、文件名、项目上下文；绝对路径只作为本机定位辅助。
4. 发现旧 Obsidian 路径 `<OLD_OBSIDIAN_VAULT_PATH>` 时，先记录为待修复，不直接批量替换。
5. 新生成索引时，必须把关联报告、CSV 清单、整理建议和同步记录互相串起来。
6. 链接健康检查通过 `node scripts/codex-link-checker.mjs <路径>` 执行；发现断链、旧路径、失效绝对路径时先生成报告，不直接批量替换。

## 旧文件处理规则

1. 旧文件保持原名，避免破坏既有链接。
2. 旧文件在索引中标注状态：`有效`、`历史`、`待确认`、`废弃但不删`。
3. 如确需改名，先生成映射表，再由用户确认后执行。
4. 批量改名、批量移动、批量替换链接均必须先单独确认。
5. 旧文件状态索引通过 `node scripts/codex-old-file-status-index.mjs` 生成或刷新。

## Skills 落地原则

1. 后续专属 skills 以用户真实工作需求和常用模板为准，不提前套固定模板。
2. 有变量的工作流采用“前提条件 + 分支规则 + 人工确认点 + 自动执行项”的结构。
3. 高频重复动作优先沉淀为自动流或小程序化复用。
4. 新 skill 进入标准：真实任务重复出现 3 次以上、触发条件稳定、输入字段明确、输出格式稳定、风险边界清楚、能明显减少重复沟通或重复操作。
5. 每月复盘 skill 使用情况：常用的保留或升级，低频的合并或降级为文档，失效的标记为历史但不直接删除。
6. 用户真实工作模板未提供前，不创建业务专属 skill；先维护 `Codex真实工作模板接入清单-YYYY-MM-DD-版本号.md`。
7. skills 使用效果通过 `node scripts/codex-skill-usage-review.mjs` 统计；低频或边界不清的 skill 优先合并或降级为文档。
8. 真实业务模板通过 `node scripts/codex-template-onboarding.mjs` 生成接入表；模板字段不完整前，不落地业务专属 skill。

## 定期维护规则

1. 每周或重要任务后运行增量索引刷新：`node scripts/codex-index-refresh.mjs`。
2. 每月生成工作流复盘：`node scripts/codex-monthly-review.mjs`。
3. 新项目启动时运行项目继承脚本：`node scripts/codex-project-bootstrap.mjs <project-dir>`。
4. 大任务开始前运行预检：`node scripts/codex-preflight-check.mjs --soft`。
5. 自动脚本只生成报告、索引或模板，不移动、不删除、不重命名旧文件。

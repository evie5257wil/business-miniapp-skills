---
name: interrupted-thread-handoff
description: >-
  跨会话或上下文压缩后接管中断任务、核对历史『观察快照』与磁盘真实文件 SHA-256 回执差异、盘点未闭环子诉求锁（prompt_turn_locks）与历史 [blocked] 长期目标并直推 R0–R2 到底的无缝续办规程。当用户说出『继续推进断开前任务』『还没做完的事帮我接管』『前面暂停的任务继续』或跨窗口交接续办时激活。 Don't use for: 全新独立单句百科知识问答、或纯图片生成请求。
---

# 断开任务观察快照重核与跨会话无缝续办规程

## 1. 适用与禁用边界 (`Scope & Negative Boundary`)
- **触发条件**：用户发出「继续推进断开前任务」「还没做完的事帮我接管」「前面暂停的任务继续推进」或跨 Codex / Antigravity 线程接力未完工程时激活。
- **不使用 (`Don't use for`)**：全新独立单句百科知识问答、或纯图片生成请求。

## 2. 标准执行规程（「状态是观察快照，先重核回执再续办」）
1. **磁盘一手真值对账（拒绝轻信旧聊天摘要）**：立即运行 `python3 scripts/skill_operator.py --workspace-dir <workspace_dir> --reconcile` 扫描 `outputs/`、`work/` 最新落盘产物 `mtime` 与 `SHA-256`、`commit-pointer.json` 派生指针及 `loop_os.sqlite :: prompt_turn_locks` 未核销子问题。
2. **三态事实剥离**：把前序进度严格拆分为 **① 磁盘已有真实验收凭证**（绝不推倒重做）、**② 仅存在 R1 静态候选稿 / 旧 `pending` 快照**、**③ 尚未落盘的缺失交付物**。
3. **R0–R2 无停顿直推到底**：凡剩余步骤属于 `R0–R2`（只读分析、生成新版本候选稿、隔离单测与渲染核验），一次性批量并推至 `no_runnable_R0_R2=true`，严禁每做半步就停下来反问用户「要不要继续」。
4. **R3–R5 单点收口**：仅在最终需要替换现网运行态配置、写入正式库或外发同步时，聚合为一张绑定 `tx_sha256` 的单指确认卡。

## 3. 历史纠偏沉淀红线（`Prompt-RSI × RHE`）
- 历史记忆与前序界面摘要仅为观察快照，严禁把旧 `pending_replay` 或静态 `PASS_WITH_LIMITS` 误当成已完成现网终验，也严禁忽略磁盘已完成的补丁而重复造轮子。
- 严禁直接改写受 `commit-pointer.json` 保护的根目录 `TOP_LEVEL_PLAN.md`、`CURRENT.md` 与 `progress.md`。

## 4. STOP AND CHECK（非黑即白真实验收门禁）
- 在输出 `【已完成】` 或 `【待确认】` 前停下自检：*是否已逐一覆盖意图锁中的全部 `Q1..Qk` 子诉求，且所有声称完成的产物均有本次实测回读哈希支撑？*
- 运行捆绑自测 `python3 tests/test_skill_smoke.py` 与 `~/.local/bin/agy-verify --tier0` 确认零回归。

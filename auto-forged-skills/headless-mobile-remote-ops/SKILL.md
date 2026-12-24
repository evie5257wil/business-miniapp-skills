---
name: headless-mobile-remote-ops
description: >-
  MacBook 通电合盖且外接显示器关闭（Headless Clamshell）状态下的防休眠驻留巡检、飞书长连接与代理直连健康诊断、手机端单指零打字确认卡片（禁拉起桌面不可见阻塞弹窗）及 <=520px 移动竖屏无溢出核验规程。当用户合盖关屏测试后台存活、用手机远程排障、优化移动端交互或核查无头守护状态时激活。 Don't use for: Word/Excel 采购公文排版、音频转录、或静态学术论文翻译。
---

# 合盖关屏无头驻留与手机单指零阻塞远程运维规程

## 1. 适用与禁用边界 (`Scope & Negative Boundary`)
- **触发条件**：用户在通电合盖 + 关闭外接屏（Headless Clamshell）场景下核查系统休眠与网络驻留、通过手机（`antigravity.google.com` / 飞书）远程操控排障、消除桌面阻塞弹窗或验收移动端页面时激活。
- **不使用 (`Don't use for`)**：Word/Excel 采购公文排版、音频转录、或静态学术论文翻译。

## 2. 标准执行规程（无头驻留与移动优先准则）
1. **无头合盖物理态采样**：运行 `python3 scripts/skill_operator.py --diagnose-headless` 一次读取 `AppleClamshellState`、`AppleClamshellCausesSleep`、`caffeinate -isu` 防系统休眠锁与 AC 电源状态，确认关外接屏后内核不进 `DarkWake` 断网态。
2. **飞书长连接与代理保活核验**：检查 `com.chenaiyan.hermes.lark` 进程及最新 `conn_id` 存活、核实 `larksuite.com` / `feishu.cn` 走直连（`DIRECT`）免受代理 XHTTP 闲置断流影响，并验证 `:3187`、`:3488` 与 Ollama `0.0 GB` 空闲显存。
3. **手机单指零打字交互护栏**：除非用户明示人在 Mac 屏幕前要求硬件签名，**严禁拉起任何 Mac 桌面阻塞弹窗**；所有 `R3–R5` 确认一律采用绑定精确 `tx_sha256`（`automatic_retry=0`）的 `ask_question` 单指点选卡片。
4. **移动竖屏 `<=520px` 验收**：凡交付可视化 HTML 界面，运行 `python3 scripts/skill_operator.py --check-mobile-html <html_file>` 并配合 `<=520px` 视口实测单列大字号零横向滚动。

## 3. 历史纠偏沉淀红线（`Prompt-RSI × RHE`）
- 严禁使用改 `sysctl`、改 `MTU` 或禁用 `awdl0` 等有副作用偏方；所有常驻修复走 `launchd` 免 TCC 路径与原生 `caffeinate -isu`。
- 手机远程沟通必须结论先行、路径可点击，禁止要求用户在手机键盘手敲长串确认文本。

## 4. STOP AND CHECK（非黑即白真实验收门禁）
- 在输出 `【已完成】` 前停下自检：*是否确认全程未触发桌面阻塞弹窗、无头睡眠锁与飞书 WSS 实测在线、Ollama 空闲显存为 `0.0 GB`？*
- 运行捆绑自测 `python3 tests/test_skill_smoke.py` 与 `~/.local/bin/agy-verify --tier0` 确认零回归。

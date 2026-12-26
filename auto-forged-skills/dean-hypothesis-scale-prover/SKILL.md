---
name: dean-hypothesis-scale-prover
description: >-
  在编写高并发架构代码、排查量化回撤/留存归因或合入 AI 生成代码前，执行 Jeff Dean 信封背面容量与 p99 扇出尾延迟定量核算（10x 破损点/100x 重写点）、Demis Hassabis 三竞争假说（含 1 逆向视角）最小证伪实验（Kill-Test）及 Addy Osmani 幻觉依赖 AST 实测核验。Don't use for: 单句简单事实问答、Word/Excel 企业合规文档行政公文排版、或纯静态 CSS 颜色微调。
---

# 定量容量推演、可证伪假说合成与零幻觉依赖核验规程

## 1. 适用与禁用边界 (`Scope & Negative Boundary`)
- **触发条件**：系统架构设计压力测算（QPS / 内存 / I/O / p99 尾延迟）、复杂策略/量化回撤/业务异动多假说归因、或合入大型 AI 生成 PR 前的零幻觉依赖与威胁核查。
- **不使用 (`Don't use for`)**：单句简单事实问答、Word/Excel 企业合规文档行政公文排版、或纯静态 CSS 颜色微调。

## 2. 标准执行规程 (`Steps`)
1. **剥离事实与信封背面定量算账 (`Dean Scale Math`)**：区分一手已验证事实与共识假设；禁止使用“很快/高可扩展”等模糊词，运行捆绑算子换算真实物理单位（`ms`, `MB/s`, `GB`, 扇出后 `p99` 放大概率与 Little's Law 并发水位），定位 `10x` 负载首个崩溃组件与 `100x` 必须重写的单热路径：
   `python3 scripts/prove_scale_and_imports.py --envelope-math --qps <qps> --p99-ms <ms> --fanout <n> --payload-kb <kb>`
2. **三竞争假说与最小证伪实验 (`Hassabis Kill-Test`)**：针对未知根因或策略问题，强制构造 **3 个竞争假说（必须含 1 个反共识逆向假说 `Contrarian View`）**，为每个假说设计最小决定性证伪实验（`Kill-Test`）及能推翻当前结论的精确翻转信号（`Flip Signal`）。
3. **幻觉依赖 AST 扫描与高危威胁过筛 (`Osmani Proof-First`)**：若涉及代码变更，对触及 `auth / payments / secrets / untrusted input` 的路径执行威胁检查，并运行 AST 导入核验算子确保 `0` 幻觉包混入：
   `python3 scripts/prove_scale_and_imports.py --verify-imports "<target_py_or_dir>"`

## 3. 结构化交付契约 (`Output Contract`)
- **定量容量表 / 最强假说先行**：首屏给出带物理单位的 `1x / 10x / 100x` 瓶颈算术表，或带 `2–3` 条一手事实支撑的头号假说。
- **证伪与权衡对照**：逐条列出其余竞争假说的精确 `Kill-Test`（或次优架构方案的量化权衡对比）与未决未知项。
- **零幻觉与实测证明**：贴出算子 JSON 回执与真实单测结果；未实际运行的检查必须显式标为「部分验证 / 待测提议」，严禁冒充通过。

## 4. STOP AND CHECK（非黑即白真实验收门禁）
- 完结前停下自检：*是否已将所有模糊性能形容词替换为显式数值上下界？是否区分了相关性与因果机制且给出了精确翻转信号？所有新增 `import` 是否已通过捆绑 AST 算子实测 `0` 幻觉依赖？*
- 运行捆绑自测 `python3 tests/test_skill_smoke.py` 与系统门禁 `~/.local/bin/agy-verify --tier0` 确认零回归。

---
name: external-intel-kernel-absorber
description: >-
  第一性原理外部情报「弃壳取核」评估与微核吸收工作流：当用户发来 x.com 推文/长文、arXiv 论文、GitHub 仓库或 HuggingFace 链接并要求评估是否值得吸收/安装时触发。自动穿透拉取一手原文，按「淘汰噪音 / 本机超集已覆盖 / 提取零依赖核心算法入 Loop-OS」三层裁决并核销 SQL 吸收淘汰账单。Don't use for 泛网页百科搜索、常规前端排障或未脱敏私密材料外发。
---

# 外部情报第一性原理「弃壳取核」微核吸收规程

## 1. 适用与禁用边界 (`Scope & Negative Boundary`)
- **触发场景**：用户直接丢入 `x.com`、`arXiv`、`GitHub`、`HuggingFace` 链接，或要求评估外部开源项目/论文是否匹配本机框架。
- **不使用 (`Don't use for`)**：普通事实搜索、本地企业合规文档合同/日常记录排版，或任何将本地未脱敏私密资料上传云端的操作。

## 2. 标准执行规程（祈使句直行）
1. **穿透一手原文（禁读二手营销摘要）**：使用捆绑脚本 `scripts/fetch_primary_intel.py` 拉取完整推文、X 长文及引用的 `arXiv` 论文全文或 GitHub 源码。
2. **三层弃壳取核裁决**：对照 `loop_os.sqlite` 现役能力（`rhe_rubrics` / `gemini_assets_rsi` / `skill_usage_rsi`）拆分为：① 🚫 淘汰噪音/重型空壳；② ✅ 本机超集已覆盖；③ 🧬 缺失纯标准库算法内核。
3. **候选区 R1 隔离实测与隐私门禁**：仅将缺失算法写成零第三方依赖模块放入 `work/.../staged_*/` 并跑通隔离单测；凡涉及云端笔记本投喂必过本地正则脱敏门禁。
4. **三源雷达墓碑、UCB1 信源调权与单指合入**：更新墓碑与信源 `alpha/beta` 刷新 SQL 总账单；若用户正连续发链接，提供非阻塞口令 `1` 待发完一键合入运行态。

## 3. 历史纠偏沉淀红线（`Prompt-RSI × RHE`）
- 严禁字面理解『全部安装』去装重型 Docker/npm 全家桶，坚持只吸数学/算法微核、零常驻膨胀。
- 未脱敏企业合规文档报价、税号、身份证与密钥严禁外发上云。
- **[AutoSkill-MERGE 轨迹沉淀 · 22次复用]** 覆盖外部 `x.com / arXiv / GitHub / HuggingFace` 链接与反向挖掘候选的第一性原理三层弃壳取核裁决及 SQL 总账单核销。

## 4. 非黑即白真实验收门禁
- 完结前必须运行并贴出实测结果：`~/.local/bin/agy-verify --tier0`（严禁拿静态 dry-run 或表面 `exit 0` 冒充真实验收）。

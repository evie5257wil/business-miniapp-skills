---
name: office-visual-loop
description: >-
  无头 Office（.docx/.xlsx/.pptx）1-based 稳定语义寻址与「Render -> Score -> Look -> Fix」视觉爬山棘轮闭环规程：填补本机无 soffice/pdftoppm/pandoc 且手机合盖远程禁弹桌面 Office 阻塞窗的缺口，自动执行结构大纲寻址、0-10分量化版式爬山棘轮（>=9.0）、无头 Chrome 高保真 PNG 渲染与 read_file 亲眼查版。Don't use for 纯 Markdown/代码文本编辑、网页前端动效开发或冒充正式上会前的桌面原生 Word 首开终验。
---

# 无头 Office 语义寻址与视觉爬山棘轮规程（`Render -> Score -> Look -> Fix`）

## 1. 适用与禁用边界 (`Scope & Negative Boundary`)
- **触发场景**：生成、修改或审核 Word（`.docx` 立项请示/四联预审归档表/比选表/红线合同）、Excel（`.xlsx` 日常工作记录/评分矩阵）或 PowerPoint（`.pptx` 上会汇报），尤其在 MacBook 合盖关屏手机远程控制时。
- **不使用 (`Don't use for`)**：纯代码/Markdown 编辑、静态网页 UI 设计，或将无头替代渲染伪装成正式拷入 `KINGSTON` 前的原生 Microsoft Office 首开终验。

## 2. 标准执行规程（祈使句直行）
1. **1-Based 语义大纲寻址（禁盲拆 XML 硬替）**：运行 `~/.local/bin/agy-office-eye outline "<文件>" --json` 与 `get "<文件>" "/body/table[1]/row[2]/cell[2]"` 精确定位段落、单元格、表单框、公式与幻灯片形状。
2. **版本化落盘与版式爬山棘轮打分（`Visual Hill-Climb Ratchet`）**：一切修改走新版本文件（禁静默覆盖原件），运行 `~/.local/bin/agy-office-eye score "<新版本文件>" [--ratchet-prev <上版分数>]`；评分从「固定行高裁切、预勾选框、`GB 32100` 税号、Excel 公式报错与未缓存 `<v>`、未填占位符」五维量化 `0.0–10.0` 分，**低于 `9.0` 或较上版回退必须回修重算**（发现缺陷自动回流 `rhe_evidence_nodes`）。
3. **无头 PNG 视觉自检（`Render -> Look -> Fix`）**：运行 `~/.local/bin/agy-office-eye screenshot "<新版本文件>" -o "<隔离目录>/page.png"`（或整包调用 `~/.local/bin/agy-office-autopilot "<目录>"`），并**必须调用 `read_file` 亲眼核查截图**是否存在中文下半截裁切、表格出界、错位或漏填。
4. **草稿锁与分轴诚实收口**：外发或归档包一律走 `Draft-Only` 草稿预览锁；手机远程阶段标注 `无头视觉棘轮 >=9.0 通过（待桌面原生 Office 首开终验）`。

## 3. 历史纠偏沉淀红线（`Prompt-RSI × RHE`）
- 本机未安装 `soffice`/`pdftoppm`/`pandoc`，严禁在脚本里盲调上述缺失命令报错空转；全程优先调用 `~/.local/bin/agy-office-eye`。
- 企业合规文档与工作记录属 `private/raw` 私密材料，严禁外发云端 Hosted 服务；即使后续选装外部 `officecli` 二进制，也必须在 `sandbox-exec (deny network*)` 禁网沙箱下运行。

## 4. 非黑即白真实验收门禁
- 完结前必须通过：`~/.local/bin/agy-office-eye --self-test && ~/.local/bin/agy-verify --tier0`。

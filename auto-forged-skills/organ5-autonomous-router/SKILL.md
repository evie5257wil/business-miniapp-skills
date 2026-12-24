---
name: organ5-autonomous-router
description: 本机 Organ 5 (Gemma 4 26B-A4B MoE 90tok/s + Omni-MemOS + Zero-Token Decision Triage) 零配额指针式自动调用与异构 Fresh-Eyes 盲审路由契约。在批量候选零Token打分分诊、检索历史记忆、摘要本地未脱敏大文件或完成关键代码/技能/合同草稿需异构模型交叉盲审时自动触发。
---

# Organ 5 零拷贝自主调用、零生成分诊与异构盲审路由规则 (0 云端配额 · 0.0 GB 空闲显存)

**第一性原理铁律（禁止全文回传 & 异构交叉纠偏）**：处理本地大文件、未脱敏合同、批量链接或关键方案定稿时，**严禁先把整份原文读入云端上下文再塞进 JSON 字符串参数**！一律传本地路径指针或调用前置分诊器，且调用结束后必须确保 Ollama 归零 `0.0 GB` 显存：

1. **批量候选零生成 Token 极速打分分诊 (`Decision Triage` · `R0`)**：面对批量链接、企业合规文档文件清单或长流水，优先运行 `~/.local/bin/agy-decision-triage <文件或条目> [--organ5-gemma4]`，在 `<15ms` 内输出 `0-100` 校准分并切分 `HOT (>=75) / WARM / CUT (<45)`，提前砍掉 `70%+` 噪音再交主模型精读。
2. **历史记忆与项目背景图邻域关联 (`R0`)**：运行 `~/.local/bin/organ5 mem "<关键词>"` 或调用 `local_federated_memory_search`。
3. **本地未脱敏大文件/长日志零拷贝初筛 (`R0`)**：运行 `~/.local/bin/organ5 sum "/绝对/路径" --focus "提取维度"` 或调用 `local_gemma4_private_summarize(file_path=...)`（原始字节 `0` 进入云端，仅收回百字高密度摘要）。
4. **关键产物定稿前异构 Fresh-Eyes 契约证伪盲审 (`Contract-Only + Disprove` · `R1`)**：云端 `Gemini 4` 完成重大架构方案、核心脚本、`SKILL.md` 或采购材料草稿后，运行 `~/.local/bin/organ5 audit "/绝对/路径"`（或 `--git-diff`），由异构家族模型 `gemma4:26b-a4b-it-q8_0`（`90.2 tok/s`）剥离作者自辩并构造至少 2 个边界反例独立挑刺。
5. **受控单轮只读治理核验 (`R0`)**：运行 `~/.local/bin/organ5 ask "<问题>" [--skill <技能名>]` 或调用 `local_hermes_agent_readonly_run`（默认走进程内 `~1s` 极速路径；验证飞书网关 CLI 时加 `--cli`）。

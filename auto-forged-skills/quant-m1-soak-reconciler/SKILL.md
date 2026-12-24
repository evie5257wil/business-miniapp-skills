---
name: quant-m1-soak-reconciler
description: >-
  多资产量化系统 30 天模拟盘浸泡（:3488 Paper Soak）健康核查、策略层零直接实盘下单越权静态审计、单笔硬顶 <= 1000 USD 风控边界核验及 Web->SDK->Controller->Journal 合成 M1 全链路 correlation ID 对账规程。当用户检查交易 Bot 浸泡进度、核验 M1 崩溃恢复对账或审查量化策略风控安全边界时激活。 Don't use for: 企业合规文档 Word 立项请示撰写、日常 Excel 行政考勤填表、或直接代客执行真实资金买卖。
---

# 量化模拟盘浸泡监控与M1只读对账零越权门禁规程

## 1. 适用与禁用边界 (`Scope & Negative Boundary`)
- **触发条件**：核查 `:3488` 30 天模拟盘浸泡（Paper Soak）运行态、验证 `Web -> SDK -> Controller -> Journal` 合成 M1 请求追溯与重启对账、或审计量化策略代码风控隔离边界时激活。
- **不使用 (`Don't use for`)**：企业合规文档 Word 立项请示撰写、日常 Excel 行政考勤填表、或直接代客执行真实资金买卖。

## 2. 标准执行规程（量化风控与对账铁律）
1. **模拟盘浸泡与守护探针**：运行 `python3 scripts/skill_operator.py --audit-quant` 检测 `:3488` 模拟盘总控端口、30 天浸泡会话目录最新心跳及 `atlas-wal-federated` 写入状态。
2. **策略层零直接下单越权扫描**：对策略目录执行静态红线扫描，确保策略计算模块**零直接调用券商/交易所实盘下单端点**，所有信号必须经独立 Controller 风控闸门（单笔名义本金硬顶 `<= 1000 USD`）。
3. **M1 全链路对账与崩溃恢复核验**：核对同一 `correlation_id` 在 `Web -> SDK -> Controller -> Journal` 四层日志中的幂等唯一性，确认进程重启读回后 `0` 重复派单、`0` 孤儿挂单。
4. **静态修复与运行态诚实分界**：任何仅完成静态代码修改而未跑通真实浸泡/回放用例的候选，一律标注 `PASS_WITH_LIMITS`（部分验证），严禁冒充实盘准入完成。

## 3. 历史纠偏沉淀红线（`Prompt-RSI × RHE`）
- 修改状态字典或本地化文案时，必须同步校验 `display.KEYS` 白名单集合测试，防止新增状态键引发运行态 `KeyError` 或静审 `BLOCK`。
- 严禁在未获 `R4` 独立确认的情况下触碰任何真实券商交易凭据或解除 `paper-only` 锁。

## 4. STOP AND CHECK（非黑即白真实验收门禁）
- 在输出 `【已完成】` 前停下自检：*是否已通过捆绑算子确认策略层零实盘越权、`:3488` 浸泡在线，且清晰区分了模拟盘指标与实盘准入状态？*
- 运行捆绑自测 `python3 tests/test_skill_smoke.py` 与 `~/.local/bin/agy-verify --tier0` 确认零回归。

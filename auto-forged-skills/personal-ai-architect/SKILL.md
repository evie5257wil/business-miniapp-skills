---
name: personal-ai-architect
description: Execute Developer's autonomous Personal AI Systems Architect workflows across S1-S4 procurement preflight, zero-recall 10-workline daily records, nightly sleep autopilot, portable memory sync, and 8-workspace quality gates.
---

# Personal AI Systems Architect (`V8.2` Autopilot Runbook)

Use this skill whenever orchestrating cross-domain automation, morning/evening closeouts, procurement intake, daily work-record drafting, or cross-model memory migration.

## 1. Five Core Executable Actuators (Ordered by Weekly Time Saved, `~11.8 h/wk`)

1. **Procurement `S1–S4` Automated Preflight & Ledger (`~3.8 h/wk`)**:
   - Scan all active projects: `~/.local/bin/agy-procurement-autopilot --scan`
   - Instant preflight on a new folder/file: `~/.local/bin/agy-procurement-autopilot --intake "/path/to/dir"`
2. **Zero-Recall Daily Work Record Preview Drafter (`~2.5 h/wk`)**:
   - Auto-draft single-box paste cards (`0` `.xlsx` overwrite): `~/.local/bin/agy-workrecord-autodraft`
3. **Sleep-Time Full-Stack Autopilot, Nightly Dreaming & Morning Decision Brief (`~2.2 h/wk`)**:
   - Generate Obsidian `00_今日晨间自动驾驶待拍板早报-CURRENT.md` + `outputs/brain/proposed/YYYY-MM-DD.md`: `~/.local/bin/agy-nightly-autopilot`
4. **Universal Plain-Text `brain/` & Cross-Model Portable Memory (`~1.8 h/wk`)**:
   - Sync `outputs/brain/` (`AGENTS.md`, `me.md`, `voice.md`, `taste.md`, `facts.md`, `decisions.md`, `inbox.md`, `annoyances.md`, `handoff.md`, `people/`, `projects/`, `briefs/`): `~/.local/bin/agy-brain-eval --sync-brain`
   - Refresh portable JSON + Obsidian profile `v2.0` & handoff `v5.0`: `~/.local/bin/agy-portable-memory`
5. **5 Specialist Agents, Karpathy Locked-Grader Evals, `taste.md` Editor & Quality Gate (`~1.5 h/wk`)**:
   - Inspect/verify ADK 2.17 5-specialist team: `~/.local/bin/agy-specialist-agents`
   - Run Karpathy SHA-256 locked-grader + held-back eval loop & `taste.md` verdict: `~/.local/bin/agy-brain-eval --karpathy-loop`
   - Run Google 20-step ADK 7-tier pattern router & 7-thread trajectory/cost-caching RSI eval: `~/.local/bin/agy-trajectory-eval`
   - Run 8-workspace + Office + `<=520px` HTML + `0.0GB` VRAM quality gate: `~/.local/bin/agy-quality-gate`

## 2. Autonomous Decision Boundary

- **Execute autonomously (`R0–R2`, zero interruption)**: Read-only analysis, version-forward candidate generation (`v1.x -> v1.y`), single-box work-record preview staging, strict OOXML/USCC preflight, lossless `LCM-RSI` compression, and `0.0 GB` VRAM release.
- **Interrupt via 1-tap `ask_question` card ONLY on `R3–R5`**: Mutating locked `.xlsx` or active runtime configs (`R3`), credentials/real money (`R4`), deleting originals, external sending/publishing, or enabling new packages/schedules (`R5`).

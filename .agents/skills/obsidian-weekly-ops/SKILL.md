---
name: obsidian-weekly-ops
description: Use for weekly Obsidian operations maintenance, graph scans, backup-link checks, warning review, and traceable maintenance logs.
title: "obsidian-weekly-ops"
version: "1.0"
scope: "maintenance-ops"
---

# obsidian-weekly-ops

## Goal
Standardize weekly ops for Obsidian/graph-scan/backup-link-fix with one-click execution and auditable logs.

## Required cadence
- Weekly self-check for scripts and logs
- Keep one trace file per execution date
- Keep warning-level issues visible, failures blocked

## Workflow
1. Run one-click selfcheck script and confirm report output.
2. Run weekly execution command.
3. Confirm report files exist (vault path or fallback path).
4. Append result to closure record.

## Outputs
- Relationship graph weekly report
- Backup-link repair report
- Weekly trace in Obsidian vault

## Suggested default commands
- `zsh scripts/obsidian-weekly-selfcheck.sh`
- `zsh scripts/obsidian-weekly-runner.sh`

## Version policy
- File names and reports follow: `...-YYYY-MM-DD-版本.md`
- First publish is `1.0`

## Script availability fallback

- Script references in this skill are optional execution helpers, not guaranteed project-global commands.
- Before running any referenced script, verify that it exists relative to this skill directory or the current project directory.
- If a referenced script is missing, do not create an empty placeholder script and do not block the task automatically.
- Use the nearest available manual workflow, current project script, or dated Obsidian/outputs record instead.
- Record missing real implementations as follow-up work only when the script is truly needed.

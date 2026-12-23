#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
TRACE_DIR="${PROJECT_ROOT}/outputs"
SKILL_WORKTREE="${SKILL_WORKTREE:-$HOME/Documents/Codex/business-miniapp-skills/.agents/skills}"
DEFAULT_SKILL_VERSION="1.0"
TODAY="$(date '+%Y-%m-%d')"
TRACE_FILE="${TRACE_DIR}/github-发布留痕-${TODAY}-${DEFAULT_SKILL_VERSION}.md"
DRY_RUN=true
DO_PUSH=false
PUBLISH_TAG="${1:-publish-${TODAY}}"
HAS_TOKEN_PUSH=0
PUSH_COMMAND=""
GITHUB_TOKEN_SERVICE="${GITHUB_TOKEN_SERVICE:-codex-github-token}"
GITHUB_TOKEN_ACCOUNT="${GITHUB_TOKEN_ACCOUNT:-evie5257wil}"

load_github_token() {
  if [[ "${GITHUB_TOKEN:-}" != "" ]]; then
    return 0
  fi

  if command -v security >/dev/null 2>&1; then
    GITHUB_TOKEN="$(security find-generic-password -a "$GITHUB_TOKEN_ACCOUNT" -s "$GITHUB_TOKEN_SERVICE" -w 2>/dev/null || true)"
    export GITHUB_TOKEN
  fi
}

run_push_if_needed() {
  local repo_dir="$1"
  local skill_name="$2"
  if [[ "$DO_PUSH" != true ]]; then
    return 0
  fi

  local repo_root
  repo_root="$(git -C "$repo_dir" rev-parse --show-toplevel)"
  local branch
  branch="$(git -C "$repo_dir" rev-parse --abbrev-ref HEAD)"
  local outcome="failed"
  local push_cmd="git push"

  load_github_token

  if [[ "${GITHUB_TOKEN:-}" != "" ]]; then
    local remote_url
    remote_url="$(git -C "$repo_dir" remote get-url origin)"
    if [[ "$remote_url" == https://* ]]; then
      local token_remote="https://x-access-token:${GITHUB_TOKEN}@${remote_url#https://}"
      local masked_remote="https://x-access-token:***@${remote_url#https://}"
      push_cmd="git push ${masked_remote} ${branch}:refs/heads/${branch}"
      HAS_TOKEN_PUSH=1
      if (cd "$repo_dir" && git push "$token_remote" "${branch}:refs/heads/${branch}" >> "${TRACE_FILE}.push" 2>&1); then
        git -C "$repo_dir" branch --set-upstream-to="origin/${branch}" "$branch" >/dev/null 2>&1 || true
        outcome="succeeded"
      fi
    else
      push_cmd="git push -u origin ${branch}"
      if (cd "$repo_dir" && git push -u origin "$branch" >> "${TRACE_FILE}.push" 2>&1); then
        outcome="succeeded"
      fi
    fi
  else
    push_cmd="git push -u origin ${branch}"
    if (cd "$repo_dir" && git push -u origin "$branch" >> "${TRACE_FILE}.push" 2>&1); then
      outcome="succeeded"
    fi
  fi

  {
    echo "  - skill: ${skill_name}"
    echo "    - repo: ${repo_root}"
    echo "    - push: ${outcome}"
    if [[ "$HAS_TOKEN_PUSH" -eq 1 ]]; then
      echo "    - push方式: HTTPS Token（已脱敏）"
    else
      echo "    - push方式: Git 默认身份"
    fi
    echo "    - push_command: ${push_cmd}"
  } >> "${TRACE_FILE}"

  if [[ "$outcome" == "failed" ]]; then
    local tail_line
    tail_line="$(rg -n "." "${TRACE_FILE}.push" | tail -n 1 | sed 's/^[0-9]*://g' 2>/dev/null || true)"
    echo "    - push异常: ${tail_line}" >> "${TRACE_FILE}"
    return 1
  fi

  echo "    - push输出: $(wc -l < "${TRACE_FILE}.push" 2>/dev/null || echo 0) 行" >> "${TRACE_FILE}"
  return 0
}


usage() {
  cat <<'EOF'
Usage:
  zsh github-auto-delivery.sh [--apply] [--push] [--skill-root <path>] [--tag <tag>] [--] <file-or-dir ...>

Options:
  --apply         Execute copy/sync actions (default: plan-only)
  --push          Push after commit in skill repositories (requires git remote)
  --skill-root    Override destination skill repo root
  --tag           Publish tag for trace

Recommended flow:
  1) zsh github-auto-delivery.sh src1 src2 ...
  2) review generated trace
  3) zsh github-auto-delivery.sh --apply --push --tag v1.0.0 src1 src2 ...
EOF
}

if [[ $# -eq 0 ]]; then
  usage
  exit 1
fi

declare -a ARGS=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --apply)
      DRY_RUN=false
      shift
      ;;
    --push)
      DO_PUSH=true
      shift
      ;;
    --skill-root)
      SKILL_WORKTREE="$2"
      shift 2
      ;;
    --tag)
      PUBLISH_TAG="$2"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    --)
      shift
      ARGS+=("$@")
      break
      ;;
    *)
      ARGS+=("$1")
      shift
      ;;
  esac
done

if [[ ${#ARGS[@]} -eq 0 ]]; then
  usage
  exit 1
fi

mkdir -p "${TRACE_DIR}"
mkdir -p "${SKILL_WORKTREE}"
: > "${TRACE_FILE}.push"

declare -a SKILL_DIRS
declare -a NON_SKILL_FILES

add_skill_dir() {
  local dir="$1"
  dir="$(cd "$dir" && pwd)"
  local normalized="${dir%/}"
  local exists=1
  for i in "${SKILL_DIRS[@]-}"; do
    if [[ "$i" == "$normalized" ]]; then
      exists=0
      break
    fi
  done
  if [[ $exists -eq 1 ]]; then
    SKILL_DIRS+=("$normalized")
  fi
}

for item in "${ARGS[@]}"; do
  if [[ ! -e "$item" ]]; then
    echo "[WARN] Missing input skipped: $item"
    continue
  fi

  if [[ -d "$item" ]]; then
    while IFS= read -r skill_file; do
      add_skill_dir "$(dirname "$skill_file")"
    done < <(rg --files "$item" -g 'SKILL.md')
  else
    base="$(basename "$item")"
    if [[ "$base" == "SKILL.md" ]]; then
      add_skill_dir "$(dirname "$item")"
    else
      NON_SKILL_FILES+=("$item")
    fi
  fi
done

{
  echo "# GitHub 发布留痕（${TODAY}）"
  echo
  echo "- 发布标签：${PUBLISH_TAG}"
  echo "- 模式：$([[ "$DRY_RUN" == true ]] && echo "计划模式" || echo "执行模式")"
  echo "- 执行时间：$(date '+%F %T')"
  echo "- Skill 落盘根路径：${SKILL_WORKTREE}"
  echo
  echo "## 一、识别到的 Skill 清单"
} > "$TRACE_FILE"

if [[ ${#SKILL_DIRS[@]} -eq 0 ]]; then
  echo "- 未识别到可落库 Skill 目录" >> "$TRACE_FILE"
else
  for dir in "${SKILL_DIRS[@]}"; do
    skill_name="$(basename "$dir")"
    dest="${SKILL_WORKTREE}/${skill_name}"
    echo "- skill: ${skill_name}" >> "$TRACE_FILE"
    echo "  - source: ${dir}" >> "$TRACE_FILE"
    echo "  - target: ${dest}" >> "$TRACE_FILE"
    if [[ "$DRY_RUN" == false ]]; then
      echo "  - action: 同步并覆盖到 skill 根目录" >> "$TRACE_FILE"
      mkdir -p "$dest"
      rsync -a --delete "$dir/" "$dest/"
      if git -C "$dest" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
        repo_root="$(git -C "$dest" rev-parse --show-toplevel)"
        echo "  - action: 检测到 Git 工作区，已执行 commit（如有变更）" >> "$TRACE_FILE"
        (cd "$repo_root" && git add -A "$dest" && git commit -m "chore: sync skill ${skill_name} delivery ${PUBLISH_TAG}" || true)
        if [[ "$DO_PUSH" == true ]]; then
          if ! run_push_if_needed "$repo_root" "$skill_name"; then
            echo "[WARN] push failed for ${dest}"
          fi
        fi
      else
        echo "  - action: 未检测到 Git 工作区（请确认 SKILL_ROOT 是否在仓库内）" >> "$TRACE_FILE"
      fi
    else
      echo "  - action: 计划同步（请加 --apply 执行）" >> "$TRACE_FILE"
    fi
  done
fi

{
  echo
  echo "## 二、非 Skill 工件（默认同样提交 GitHub）"
} >> "$TRACE_FILE"

if [[ ${#NON_SKILL_FILES[@]} -eq 0 ]]; then
  echo "- 无其他文件输入" >> "$TRACE_FILE"
else
  for file in "${NON_SKILL_FILES[@]}"; do
    echo "- $file" >> "$TRACE_FILE"
  done
fi

{
  echo
  echo "## 三、执行检查项（发布前）"
  echo '- 已完成脱敏：请确保本地运行 `pre-github-sanitize.sh`（或等效脚本）'
  echo "- 请在 PR/Release 中附加留痕路径：${TRACE_FILE}"
  echo "- 请补充提交与 PR 链接、Commit Hash"
  echo "- 版本规则：文档与任务文件按 '文件名-YYYY-MM-DD-版本号' 命名（版本 1.0 起）"
} >> "$TRACE_FILE"

echo "✅ 发布留痕已生成：$TRACE_FILE"

if [[ "$DRY_RUN" == true ]]; then
  echo '[INFO] 当前为计划模式：未写入 skill 目标目录。执行 --apply 以同步'
else
  echo "[INFO] 执行模式完成。若未启用 --push，请手动确认后再推送"
fi

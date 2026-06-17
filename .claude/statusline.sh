#!/bin/bash
# Two-row status line for Claude Code.
# Row 1: model · current dir · git branch (+dirty marker)
# Row 2: cwd path
#
# Configured via .claude/settings.json → statusLine. Reads the JSON context
# Claude Code passes on stdin.

input=$(cat)

# Pull fields with node (always available in this stack) — avoids a jq dependency.
model=$(printf '%s' "$input" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);process.stdout.write(j.model?.display_name||"Claude")}catch{process.stdout.write("Claude")}})')
cwd=$(printf '%s' "$input" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);process.stdout.write(j.workspace?.current_dir||process.cwd())}catch{process.stdout.write(process.cwd())}})')

dir_name=$(basename "$cwd")

branch=$(git -C "$cwd" branch --show-current 2>/dev/null)
dirty=""
if [ -n "$branch" ] && [ -n "$(git -C "$cwd" status --porcelain 2>/dev/null)" ]; then
  dirty="*"
fi

# ANSI: dim for chrome, purple for the AimHuge accent.
purple=$'\033[38;5;99m'
dim=$'\033[2m'
reset=$'\033[0m'

if [ -n "$branch" ]; then
  printf "%s%s%s %s·%s %s %s%s·%s %s%s%s%s\n" "$purple" "$model" "$reset" "$dim" "$reset" "$dir_name" "$dim" "" "$reset" "$purple" "$branch" "$dirty" "$reset"
else
  printf "%s%s%s %s·%s %s\n" "$purple" "$model" "$reset" "$dim" "$reset" "$dir_name"
fi
printf "%s%s%s" "$dim" "$cwd" "$reset"

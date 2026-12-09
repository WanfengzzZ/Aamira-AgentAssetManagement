# Quick start

Put your AI assets in the cloud in 5 minutes.

## 1. Install the CLI

```bash
npm install -g aam-cli@beta
```

Requires Node.js 18 or higher.

## 2. Sign in

```bash
aam login
```

Enter your email, receive a 6-digit code. **No password needed**.

## 3. Backup local assets

```bash
aam backup
```

The CLI scans these locations automatically:

- `~/.claude/` · Claude Code's Memory / MCP / Skill
- `~/.config/codebuddy/` · CodeBuddy configs
- `~/.cursor/rules/` · Cursor rules
- Current project's `.aam/`, `AGENTS.md`, `CLAUDE.md`

First run typically uploads 20-50 assets, takes < 30 seconds.

## 4. Restore on a new device

New laptop, loaner machine, fresh OS install? One command:

```bash
aam login
aam restore
```

All Memory / MCP / Skill / Agent configs are written back to the matching IDE directories.

## Next steps

- Learn [all CLI commands](/docs/cli-reference) →
- Understand the [4 asset types](/docs/assets) →
- Let agents [call Aamira directly in Claude / Cursor](/docs/mcp) →

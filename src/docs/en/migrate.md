# Cross-IDE migration

Aamira translates assets across IDE formats via a unified intermediate representation.

## Supported directions

```
┌───────────┐      ┌───────────┐      ┌───────────┐
│  Claude   │ ────▶│   Aamira     │◀──── │  Cursor   │
│   Code    │      │  Universal│      │           │
└───────────┘      └───────────┘      └───────────┘
       ▲                  │                   ▲
       │                  ▼                   │
       │           ┌───────────┐              │
       └───────────│ CodeBuddy │──────────────┘
                   └───────────┘
```

Any direction is bidirectional, lossless (a few format-specific features emit warnings).

## Commands

```bash
aam migrate <from> <to>                    # All assets
aam migrate <from> <to> --type memory      # By type
aam migrate <from> <to> --dry-run          # Preview
```

For example, move all Claude configs to Cursor:

```bash
aam migrate claude cursor
```

## Translation rules

### Memory

| Claude `CLAUDE.md` | Cursor `AGENTS.md` | CodeBuddy `agents.md` |
|---|---|---|
| Full markdown | Full markdown (reused as-is) | Full markdown (reused as-is) |

Lossless.

### Agent Config

Claude `CLAUDE.md` → Cursor `.cursor/rules/*.mdc`: split by H2 headings, one `.mdc` per section, auto-add frontmatter:

```markdown
---
description: TypeScript strict mode
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: true
---

[Original content]
```

Reverse Cursor → Claude: concatenate all `.mdc` into a single `CLAUDE.md`, sorted by filename as H2 sections.

### MCP

Copy `mcpServers` dict as-is, no differences.

### Skill

Only Claude Code natively supports skills. Migrating to Cursor / CodeBuddy outputs them to the **project's `.aam/skills/` folder** (so the IDE's prompt can reference them).

## Dry-run example

```bash
$ aam migrate claude cursor --dry-run

== Memory ==
  ✓ ~/.claude/CLAUDE.md → AGENTS.md (1 file, 4.2 KB)

== Agent Config ==
  ✓ CLAUDE.md (3 sections) → 3 .cursor/rules/*.mdc files

== MCP ==
  ✓ 4 servers transferable as-is

== Skill ==
  ⚠ 2 skills will be exported as .aam/skills/ (Cursor lacks native skill support)
```

## Conflict handling

If the target IDE already has an asset with the same name:
- Default: keep the newer `updated_at`
- `--force`: overwrite
- `--merge`: smart merge (Memory only)

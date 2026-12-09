# The 4 asset types

Aamira categorizes all AI-related data into 4 asset types, mapping to actual concepts inside each IDE.

## Memory

Agent's long-term memory across sessions. Aamira is the **first** to solve cloud-sync for this type — no other tool addresses it.

| IDE | Physical location |
|---|---|
| Claude Code | `~/.claude/CLAUDE.md` |
| CodeBuddy | `~/.config/codebuddy/agents.md` |
| Cursor | Project's `AGENTS.md` |

Features:
- **Auto cloud-snapshot every 3 days** (no manual work)
- Multi-device incremental merge
- Export as markdown / JSON

Typical content: user preferences, project conventions, ADR decisions, debug log summaries.

## MCP (Model Context Protocol Server)

Third-party extensions adding new tools/data sources for agents.

Physical location:

```json
// ~/Library/Application Support/Claude/claude_desktop_config.json
{
  "mcpServers": {
    "filesystem": { "command": "npx", "args": ["@modelcontextprotocol/server-filesystem"] },
    "aam":        { "command": "aam", "args": ["mcp", "serve"] }
  }
}
```

Aamira treats each MCP server config as a single asset for backup/sync.

## Agent Config

System prompt / behavior rules / safety policies. Format differs per IDE; Aamira **auto-translates** during migration:

| IDE | File |
|---|---|
| Claude Code | `CLAUDE.md` (markdown frontmatter) |
| CodeBuddy | `AGENTS.md` (Claude-compatible) |
| Cursor | `.cursor/rules/*.mdc` (multi-file + frontmatter) |

`aam migrate claude cursor` splits 1 `CLAUDE.md` into multiple `.mdc` files, sliced by H2 headings.

## Skill

Reusable sub-task workflows, Claude 4's native capability.

Physical location: `~/.claude/skills/<skill-name>/`

Each skill contains:
- `SKILL.md` — main entry
- `scripts/*.sh` — optional scripts
- `resources/` — static resources

Aamira packages the entire directory as a single asset; SHA256 hash dedupes the whole bundle.

## Common properties

Every asset has:
- **Stable ID** (UUID)
- **SHA256 hash** (content fingerprint for dedup)
- **source_ide** (which IDE it came from)
- **device_id** (which device created it)
- **Version history** (up to 5 retained)
- **payload_storage**: `inline` (< 4KB) or `cos` (large files via COS direct upload)

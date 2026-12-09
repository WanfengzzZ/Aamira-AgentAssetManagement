# CLI reference

9 commands cover 90% of the asset lifecycle.

## aam login

```bash
aam login              # OTP code
aam login --magic      # Magic link email
```

After signing in, the JWT is stored at `~/Library/Preferences/aam-cli-nodejs/config.json` (macOS).

## aam logout

Clear local JWT.

## aam whoami

```
✓ Logged in as alex@aam.dev
  User ID:   7794572a6a1021100026e62c600a8515
  Device:    8c3f-mbp16
```

## aam backup

Scan local IDE config directories and upload to cloud:

```bash
aam backup              # Incremental (default)
aam backup --full       # Full upload
aam backup --dry-run    # Preview without uploading
```

Dedup: each asset computes SHA256 hash; skip if cloud already has it. Saves bandwidth and time.

## aam restore

Pull assets from cloud to local:

```bash
aam restore                    # Everything (routed by source_ide)
aam restore --type memory      # Only Memory
aam restore --to cursor        # Translate Claude assets to Cursor format
aam restore --asset <id>       # Single asset
```

## aam sync

Bidirectional sync (merge local + cloud changes):

```bash
aam sync                # One-shot
aam sync --watch        # Watch and auto-sync on file changes
```

## aam migrate &lt;from&gt; &lt;to&gt;

Cross-IDE migration:

```bash
aam migrate claude cursor       # Claude → Cursor
aam migrate cursor codebuddy    # Cursor → CodeBuddy
```

Auto-translates formats (`CLAUDE.md` ⇄ `AGENTS.md` ⇄ `.cursor/rules/*.mdc`).

## aam export

Export all assets as JSON:

```bash
aam export -o ./backup
aam export -o /tmp/aam --pretty
```

Output structure:

```
backup/
├── manifest.json
├── memory/
├── mcp/
├── skill/
└── agent/
```

No vendor lock-in. You can import these JSONs into other tools anytime.

## aam record &lt;text&gt;

Record a Memory manually without IDE files:

```bash
aam record "User prefers dark theme"
aam record --tag prefs "Always use pnpm"
```

Great for agents / scripts.

## aam mcp serve

Expose Aamira as an MCP server for Claude/Cursor:

```bash
aam mcp serve
```

In Claude's `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "aam": { "command": "aam", "args": ["mcp", "serve"] }
  }
}
```

Restart Claude and it can call `aam.backup` / `aam.restore` / `aam.search`.

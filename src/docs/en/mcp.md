# Let agents call Aamira directly (MCP integration)

Aamira has a built-in MCP server mode so Claude / Cursor / any MCP-compatible IDE can call Aamira as a native tool.

## Start the MCP server

```bash
aam mcp serve
```

The process listens on stdio for JSON-RPC requests. **No browser automation, no OAuth dance**.

## Configure Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "aam": {
      "command": "aam",
      "args": ["mcp", "serve"]
    }
  }
}
```

Fully restart Claude Desktop. A 🔧 icon appears in the toolbar — click it to see Aamira tools.

## Available tools

| Tool | Function |
|---|---|
| `aam.list_assets` | List all assets, filterable by type/source_ide |
| `aam.get_asset` | Read single asset's full payload |
| `aam.search` | Full-text search asset contents |
| `aam.record_memory` | Let the agent record a Memory ("User said they prefer dark theme") |
| `aam.backup` | Manually trigger current IDE's asset backup |
| `aam.restore` | Hydrate a cloud asset back to current IDE |

## Example conversation

```
You: What cursor rules do I have in Aamira?
Claude: [calls aam.list_assets type=agent_config source_ide=cursor]
        You have 3 Cursor rules: typescript-strict.mdc, no-relative-import.mdc, react-conventions.mdc

You: Copy typescript-strict to my new project ~/code/website
Claude: [calls aam.get_asset id=...]
        [writes ~/code/website/.cursor/rules/typescript-strict.mdc]
        ✓ Copied.
```

## Streaming-friendly

`aam.list_assets` returns a pagination cursor when results > 100, agents can fetch the next page seamlessly.

```json
{
  "items": [...],
  "next_cursor": "eyJsYXN0X3VwZGF0ZWRfYXQiOiIyMD..."
}
```

## Error codes

All errors are structured JSON-RPC error responses; agents decide handling by the `code` field:

```json
{
  "code": -32001,
  "message": "ASSET_NOT_FOUND",
  "data": { "asset_id": "abc123" }
}
```

## Security

- MCP server uses local JWT — no network auth
- Only accesses the currently signed-in user's assets
- No additional permission prompts

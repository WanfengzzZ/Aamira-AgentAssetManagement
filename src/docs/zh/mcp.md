# 让 Agent 直接调用 Aamira (MCP 集成)

Aamira 内建 MCP server 模式，让 Claude / Cursor / 任何 MCP 兼容 IDE 把 Aamira 作为原生工具调用。

## 启动 MCP server

```bash
aam mcp serve
```

进程会在 stdio 上监听，等待 JSON-RPC 请求。**不需要浏览器自动化、不需要 OAuth dance**。

## 配置 Claude Desktop

编辑 `~/Library/Application Support/Claude/claude_desktop_config.json`:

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

完全重启 Claude Desktop，工具栏出现 🔧 icon，点开能看到 Aamira 提供的工具。

## 可用工具

| 工具 | 功能 |
|---|---|
| `aam.list_assets` | 列出当前用户所有资产，可按 type/source_ide 过滤 |
| `aam.get_asset` | 读取单个资产完整 payload |
| `aam.search` | 全文检索资产内容 |
| `aam.record_memory` | 让 Agent 主动记一条 Memory（"用户说他喜欢深色主题"）|
| `aam.backup` | 手动触发当前 IDE 的资产备份 |
| `aam.restore` | 把云端某个资产 hydrate 回当前 IDE |

## 示例对话

```
你: Aamira 里我有哪些 cursor rules？
Claude: [调用 aam.list_assets type=agent_config source_ide=cursor]
        你有 3 个 Cursor rule 文件: typescript-strict.mdc, no-relative-import.mdc, react-conventions.mdc

你: 把 typescript-strict 复制到我的新项目 ~/code/website
Claude: [调用 aam.get_asset id=...]
        [写入 ~/code/website/.cursor/rules/typescript-strict.mdc]
        ✓ 已复制。
```

## Streaming 友好

`aam.list_assets` 当资产数 > 100 时返回分页 cursor，Agent 可以拉取下一页继续。

```json
{
  "items": [...],
  "next_cursor": "eyJsYXN0X3VwZGF0ZWRfYXQiOiIyMD..."
}
```

## 错误码

所有错误都是结构化的 JSON-RPC error response，Agent 可以根据 code 字段决定如何处理：

```json
{
  "code": -32001,
  "message": "ASSET_NOT_FOUND",
  "data": { "asset_id": "abc123" }
}
```

## 安全性

- MCP server 用本地 JWT 鉴权，不联网认证
- 只能访问当前登录用户的资产
- 不会请求额外权限弹窗

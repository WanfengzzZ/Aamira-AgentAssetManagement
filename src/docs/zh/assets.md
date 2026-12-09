# 4 类核心资产

Aamira 把所有 AI 相关数据归类为 4 种资产，对应 IDE 里实际的概念。

## Memory（记忆）

Agent 跨会话的长期记忆。这是 Aamira **首创的云端同步**类型 — 行业其他工具都没解决。

| IDE | 物理位置 |
|---|---|
| Claude Code | `~/.claude/CLAUDE.md` |
| CodeBuddy | `~/.config/codebuddy/agents.md` |
| Cursor | 项目内 `AGENTS.md` |

特性：
- **每 3 天自动云端快照**（不用你手动）
- 支持多设备增量合并
- 可导出为 markdown / JSON

典型用途：用户偏好、项目约定、ADR 决策、调试日志摘要。

## MCP（Model Context Protocol Server）

第三方扩展，给 Agent 添加新工具/数据源。

物理位置：

```json
// ~/Library/Application Support/Claude/claude_desktop_config.json
{
  "mcpServers": {
    "filesystem": { "command": "npx", "args": ["@modelcontextprotocol/server-filesystem"] },
    "aam":        { "command": "aam", "args": ["mcp", "serve"] }
  }
}
```

Aamira 把每个 MCP server 配置作为一个资产备份/同步。

## Agent Config（Agent 配置）

包括 system prompt / 行为规则 / 安全策略。各 IDE 格式不同，Aamira 在迁移时**自动转换**：

| IDE | 文件 |
|---|---|
| Claude Code | `CLAUDE.md` (markdown frontmatter) |
| CodeBuddy | `AGENTS.md` (与 Claude 兼容) |
| Cursor | `.cursor/rules/*.mdc` (多文件 + frontmatter) |

例如 `aam migrate claude cursor` 会把 1 个 `CLAUDE.md` 拆成多个 `.mdc` 文件，按 H2 标题切片。

## Skill（技能）

可复用的子任务工作流，Claude 4 的 native 能力。

物理位置：`~/.claude/skills/<skill-name>/`

每个 skill 有：
- `SKILL.md` 主入口
- `scripts/*.sh` 可选脚本
- `resources/` 静态资源

Aamira 整个目录打包成单个资产，hash 去重整目录内容。

## 共同点

所有资产都有：
- **稳定 ID**（uuid 形式）
- **SHA256 hash**（内容指纹，去重）
- **source_ide**（来自哪个 IDE）
- **device_id**（哪台设备产生的）
- **版本历史**（最多保留 5 个版本）
- **payload_storage**: `inline`（小于 4KB）或 `cos`（大文件 COS 直传）

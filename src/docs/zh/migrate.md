# 跨 IDE 迁移

Aamira 把不同 IDE 的资产格式翻译成统一中间表示，再翻译到目标格式。

## 支持的迁移方向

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

任何方向都可双向迁移，无信息丢失（少数格式独有特性会标注 warning）。

## 命令

```bash
aam migrate <from> <to>           # 整个用户所有资产
aam migrate <from> <to> --type memory   # 只迁某类
aam migrate <from> <to> --dry-run       # 预览
```

例如把 Claude 配置整体搬到 Cursor：

```bash
aam migrate claude cursor
```

## 转换规则

### Memory

| Claude `CLAUDE.md` | Cursor `AGENTS.md` | CodeBuddy `agents.md` |
|---|---|---|
| markdown 全文 | markdown 全文（直接复用） | markdown 全文（直接复用） |

无损转换。

### Agent Config

Claude `CLAUDE.md` → Cursor `.cursor/rules/*.mdc`：按 H2 标题切片，每段一个 `.mdc` 文件，自动加 frontmatter：

```markdown
---
description: TypeScript strict mode
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: true
---

[原内容]
```

反过来 Cursor → Claude：把所有 `.mdc` 拼成一个 `CLAUDE.md`，按文件名排序作为 H2 章节。

### MCP

直接复制 `mcpServers` 字典，无差异。

### Skill

只有 Claude Code 原生支持，迁移到 Cursor / CodeBuddy 时会输出为**项目内 `.aam/skills/` 文件夹**（让 IDE 内置 prompt 可以引用）。

## Dry run 示例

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

## 冲突处理

如果目标 IDE 已有同名资产：
- 默认行为：保留较新的 `updated_at`
- `--force`: 强制覆盖
- `--merge`: 智能合并（仅 Memory 支持）

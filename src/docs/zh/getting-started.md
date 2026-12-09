# 快速开始

5 分钟把你的 AI 资产装上云。

## 1. 安装 CLI

```bash
npm install -g aam-cli@beta
```

需要 Node.js 18 或更高版本。

## 2. 登录账号

```bash
aam login
```

输入邮箱，收到 6 位验证码即可。**无需密码**。

## 3. 备份本地资产

```bash
aam backup
```

CLI 会自动扫描以下位置：

- `~/.claude/` · Claude Code 的 Memory / MCP / Skill
- `~/.config/codebuddy/` · CodeBuddy 配置
- `~/.cursor/rules/` · Cursor rules
- 当前项目下的 `.aam/`、`AGENTS.md`、`CLAUDE.md`

第一次运行通常上传 20-50 个资产，耗时 < 30 秒。

## 4. 在新设备恢复

换电脑、用备用机、重装系统？一行命令：

```bash
aam login
aam restore
```

所有 Memory / MCP / Skill / Agent 配置自动写回对应 IDE 目录。

## 下一步

- 学习 [所有 CLI 命令](/docs/cli-reference) →
- 了解 [4 类核心资产](/docs/assets) →
- 在 Claude / Cursor 里 [让 Agent 直接调用 Aamira](/docs/mcp) →

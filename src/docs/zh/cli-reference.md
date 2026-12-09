# CLI 命令参考

9 个命令覆盖 90% 资产生命周期。

## aam login

```bash
aam login              # OTP 验证码
aam login --magic      # Magic link 邮件
```

登录后 JWT 保存在 `~/Library/Preferences/aam-cli-nodejs/config.json`（macOS）。

## aam logout

清除本地 JWT。

## aam whoami

```
✓ Logged in as alex@aam.dev
  User ID:   7794572a6a1021100026e62c600a8515
  Device:    8c3f-mbp16
```

## aam backup

扫描本地 IDE 配置目录上传到云端：

```bash
aam backup              # 增量上传（默认）
aam backup --full       # 全量上传
aam backup --dry-run    # 只显示会上传啥，不执行
```

去重逻辑：每个资产计算 SHA256 hash，云端已存在则跳过，省流量省时间。

## aam restore

从云端拉资产到本地：

```bash
aam restore                    # 全部拉回（按 source_ide 路由）
aam restore --type memory      # 只拉 Memory
aam restore --to cursor        # 把 Claude 资产转换成 Cursor 格式
aam restore --asset <id>       # 拉单个
```

## aam sync

双向同步（本地 + 云端差异合并）：

```bash
aam sync                # 全量同步
aam sync --watch        # 监听文件变化自动同步
```

## aam migrate &lt;from&gt; &lt;to&gt;

跨 IDE 迁移：

```bash
aam migrate claude cursor       # Claude → Cursor
aam migrate cursor codebuddy    # Cursor → CodeBuddy
```

自动转换格式（`CLAUDE.md` ⇄ `AGENTS.md` ⇄ `.cursor/rules/*.mdc`）。

## aam export

导出全部资产为 JSON：

```bash
aam export -o ./backup           # 默认输出目录
aam export -o /tmp/aam --pretty  # 缩进格式化
```

输出结构：

```
backup/
├── manifest.json
├── memory/
├── mcp/
├── skill/
└── agent/
```

无 vendor lock-in。你可以随时把这些 JSON 导入到其他工具。

## aam record &lt;text&gt;

不依赖 IDE 文件，手动记录一条 Memory：

```bash
aam record "用户偏好深色主题"
aam record --tag prefs "总是用 pnpm"
```

适合 Agent / 脚本调用。

## aam mcp serve

把 Aamira 暴露为 MCP server，让 Claude/Cursor 直接调用：

```bash
aam mcp serve
```

在 Claude `~/Library/Application Support/Claude/claude_desktop_config.json` 加：

```json
{
  "mcpServers": {
    "aam": { "command": "aam", "args": ["mcp", "serve"] }
  }
}
```

Claude 重启后即可调 `aam.backup` / `aam.restore` / `aam.search`。

# 常见问题

## 这是开源项目吗？

**Aamira 是商业产品**。

- **CLI / 个人版**：永久免费，npm 公开发行，源码可通过 `npm view` 查看
- **服务端**：私有，托管在腾讯云 CloudBase
- **企业版**：联系商务，含 SSO / 私有部署 / SLA

## 我的数据安全吗？

- 端到端加密（roadmap M2 启用）
- 当前阶段：HTTPS 传输 + CloudBase 内置 KMS 静态加密
- 数据所有权 100% 属于你，可随时 `aam export` 导出
- 无第三方数据共享，所有数据存在腾讯云上海集群

## 跟 Git 有什么区别？

| | Git | Aamira |
|---|---|---|
| 同步什么 | 项目代码 | AI 配置 / Memory / MCP / Skill |
| 范围 | 项目级 | 用户级 + 项目级 |
| Memory 同步 | ❌ | ✓ |
| 跨 IDE 迁移 | 手动 | `aam migrate` 自动 |
| Agent 调用 | ❌ | ✓ MCP server 内建 |

简单说：**Git 管代码，Aamira 管 AI 资产。它们正交、互补**。

## 可以自托管吗？

- 当前阶段：不可以
- 企业版 (M3 后)：可以，含 docker-compose 一键部署 + 私有 COS

## Agent 怎么调用 Aamira？

启动 MCP server：

```bash
aam mcp serve
```

然后在 Claude / Cursor 配置文件里把 Aamira 注册为 MCP server。详见 [MCP 集成](/docs/mcp)。

## 配额是多少？

| | 免费版 | Pro (M2) |
|---|---|---|
| 资产数 | 1000 个 | 无限 |
| 存储 | 100 MB | 5 GB |
| 设备数 | 5 台 | 无限 |
| Memory 历史版本 | 5 个 | 50 个 |

## 怎么注销账号？

```bash
aam logout
```

完全删除账号 + 所有数据：在 [GitHub Issues · aam-feedback](https://github.com/WanfengzzZ/aam-feedback/issues) 提交「删除账号」请求，5 个工作日内处理（如涉及邮箱等敏感信息请在标题写明"私下沟通"，维护者会通过 GitHub 私信回复）。

## 支持哪些 IDE？

当前（M0 测试版）：

- Claude Code ✓
- CodeBuddy ✓
- Cursor ✓

Roadmap (M1)：

- Cline
- Windsurf
- Continue
- Roo Code

## 遇到 bug 怎么办？

- 在 [GitHub Issue · aam-feedback](https://github.com/WanfengzzZ/aam-feedback/issues) 提 issue
- 请附 `aam --version` 输出和报错截图，并选择对应模板

## 怎么联系商务？

Aamira 当前由独立维护者运营，无单独商务邮箱。商务合作请在 [GitHub Issue](https://github.com/WanfengzzZ/aam-feedback/issues) 标题前缀 `[business]`，维护者会通过 GitHub 私信回复。

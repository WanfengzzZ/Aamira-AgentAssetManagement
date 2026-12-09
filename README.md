# aam-site

> Aamira 官网 — 公开静态展示站。首页 / CLI 命令参考 / 文档 / 服务条款 / 隐私政策。

[![CI](https://github.com/WanfengzzZ/aam-site/actions/workflows/ci.yml/badge.svg)](https://github.com/WanfengzzZ/aam-site/actions)

## 这个仓库是什么

Aamira 的**公开官网源码**。只包含营销与文档展示内容，**不含**登录、控制台、后端 API 或任何私有代码。

| 路由 | 内容 |
|---|---|
| `/` | 首页（产品价值、场景、CTA） |
| `/cli` | CLI 安装与命令参考 |
| `/docs/:slug` | 中英双语文档（本地 Markdown，构建期内嵌） |
| `/terms` `/privacy` | 服务条款 / 隐私政策 |

官网的 CTA 统一引导用户去 GitHub 安装开源 CLI（`npm install -g aam-cli`）。完整应用（控制台 / Insights / 设置）在私有仓库 `aam` 中。

## 技术栈

- Vite 5 + React 18 + TypeScript
- react-router-dom（BrowserRouter）
- markdown-it + `import.meta.glob`（文档本地打包，零运行时 fetch）
- 中英双语 i18n + 明暗双主题

## 与其它仓库的关系

- `aam`（私有）：完整应用 monorepo — cli / server / web
- `aam-cli`（公开）：开源 CLI，npm 发行源
- `aam-feedback`（公开）：Bug / 需求反馈 Issue 仓库

本仓库从 `aam` 的 `web/` 抽取展示层而来，独立维护。共享的设计 Token（`src/styles/tokens.css`）与文案字典需手动同步。

## 开发

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # 输出到 dist/（纯静态，可托管到任意静态托管）
pnpm preview
```

## 部署

`pnpm build` 产出纯静态 `dist/`，可直接托管（CloudBase / Vercel / GitHub Pages / 任意 CDN）。SPA 需配置 404 → index.html fallback。

## 许可证

MIT © 2026 WanfengzzZ

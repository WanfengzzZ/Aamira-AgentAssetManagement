<div align="center">

# Aamira · Agent Asset Management

**你的 AI 资产，安全可携带。**
*Your AI memory, safely portable.*

> AI 原生 · Agent 友好 · 开放协议
> AI-native · Agent-friendly · Open protocol

Aamira 是为 Agent 时代构建的 AI 资产管理平台。一条命令备份、迁移、同步你的 Memory · MCP · Agent · Skill，跨 Claude · CodeBuddy · Cursor · WorkBuddy · Codex · 豆包工作等 10 个平台全打通。

*Aamira is the asset layer purpose-built for the agent era. Backup, migrate, sync your Memory · MCP · Agent · Skill across Claude · CodeBuddy · Cursor · WorkBuddy · Codex · Doubao Work and 10 platforms in one command.*

`CLI 优先 · 隐私设计 · 商业级可靠性` · `CLI-first · Privacy by design · Production-ready`

```bash
npm install -g aam-cli@beta
```

[![npm](https://img.shields.io/npm/v/aam-cli/beta.svg)](https://www.npmjs.com/package/aam-cli)

</div>

---

> 本页内容逐条取自 Aamira 官网首页展示文案（中英双语）。

## 为 Agent 时代而构建 · Built for the agent era

| | |
|---|---|
| **为 Agent 而生** / For agents | 不是给人类的 SaaS，是 Agent 直接操作的资产层 / Not a SaaS for humans — an asset layer agents can drive directly |
| **标准协议** / Open protocol | MCP / OpenAPI / JSON Schema 优先 / MCP / OpenAPI / JSON Schema first |
| **CLI 优先** / CLI-first | Agent 在 CLI 上更高效，所以 CLI 是我们的核心入口 / Agents work better with CLIs — so we made CLI the primary surface |
| **可机读** / Machine-readable | 所有数据 deterministic JSON，无脏 HTML / Deterministic JSON for every response — no scraping HTML |

## 为什么需要 Aamira · Why Aamira

**AI 时代每个开发者都有 4 类资产 — 它们都被锁在本地。**
*Every developer has 4 kinds of AI assets — locked on local disk.*

4 类资产 = Memory（上下文记忆）· MCP（工具配置）· Agent（人设）· Skill（能力规则）。换电脑、换 IDE、新人入职，全要从零再配一遍。

| 场景 | 没有 Aamira | 有了 Aamira |
|---|---|---|
| 换设备 | 换新电脑、出差用备用机，`~/.claude` 配置又要从零搭一遍 | `aam restore` · 30 秒在新设备拉回全部资产 |
| 换 IDE | 想从 Cursor 切到 Claude Code，但所有 rules 要重写 | `aam migrate cursor claude` · 一键迁移 |
| 记忆分散 | Memory 散落在多个 IDE 和 Agent 里，Claude 不知道你跟 Cursor 说过什么 | 云端统一 Memory · 跨平台共享上下文 |

## 核心特性 · Core features

**一个 CLI，统一管理 4 类 AI 资产。**
*One CLI, four asset types.*

Agent 时代真正重要的不是模型，是这些越用越值钱的配置。
*In the agent era, the configs are the moat — not the models.*

- **100% 你的资产 / Yours** — 私有存储 · 随时取回 · 永不用于训练任何 AI 模型。版权与数据的所有权完全归你。
- **默认安全 / Secure by default** — JWT + HTTPS + COS 私读私写。所有资产按 user_id 强隔离，零信任设计。
- **增量同步 / Incremental sync** — 基于内容 Hash 的幂等去重 + 差量上传。10000 条资产平均同步耗时 < 2 秒。
- **AI Agents 协作 / AI agents collaborate** — MCP server 即将推出。当前 Claude / Cursor 可通过 CLI 命令调用，无需浏览器自动化。
- **团队协作 / Team collaboration** — 即将推出 org 资产模板共享，新同事一条命令拉取团队全部规范。

## 工作流 · Workflow

**3 条命令，覆盖 90% 的 AI 资产生命周期。**
*3 commands cover 90% of AI asset lifecycle.*

不是给你学的另一个工具，是把你已经在做的事变得可重复。
*Not yet another tool to learn — make what you already do repeatable.*

| 步骤 | 说明 |
|---|---|
| **1 · 备份 / Backup** | `aam backup --ide <platform>` 扫描指定平台（`all` 扫全部），自动入库去重。 |
| **2 · 迁移 / Migrate** | `aam migrate <from> <to>` 跨 IDE 自动转换格式，支持 Claude / Cursor / CodeBuddy / WorkBuddy / Codex / 豆包工作。 |
| **3 · 同步 / Sync** | `aam restore --ide <platform>` 在新机器、新平台上一行命令拉回所有 Agent 资产，立即可用。 |

## 不只是给人类用 —— 为 Agent 而设计 · Designed for agents

其他 SaaS 把 Web 当主战场、CLI 当附属。Aamira 反过来：CLI / API / MCP 是核心交付，Web 只是一个可视化窗口。你的 Agent 可以直接调用 Aamira 的所有能力，无需任何浏览器自动化。

*Other SaaS treat Web as the main surface and CLI as an afterthought. Aamira is the opposite: CLI / API / MCP are the core delivery; Web is just a viewport. Your agents can call every Aamira capability without any browser automation.*

- **MCP Server 即将推出** — `aam-cli` 计划内置 MCP server，Agent 届时可一行配置直接管理资产。M1 季度上线。
- **Deterministic JSON API** — 所有响应严格 JSON Schema，字段顺序、错误码稳定，Agent 无需 retry
- **结构化错误** — 错误码可枚举，Agent 直接 switch 处理，不用解析自然语言
- **Hash 幂等** — 同 hash 自动跳过，Agent 可放心重试，不怕脏数据
- **Streaming 友好** — 大资产分块上传 + COS 预签名 URL，Agent 跑长任务无内存压力
- **开放协议** — JSON Schema + OpenAPI 全开放，任何 Agent 框架可对接
- **完整可观测** — 每次 API 调用自动记录 trace，Agent 出错可直接回看完整执行链路
- **跨 IDE 互译** — 同一 Memory / Skill 在 Claude / Cursor / CodeBuddy / Codex / WorkBuddy 之间自动转换格式

## 用户故事 · User stories

从早期内测圈里精选 · 真实场景 · 真实声音
*Curated voices from our private beta · real scenarios · real users*

> 换了新 MacBook，一条 `aam restore` — puppeteer MCP、我的 doc-writer agent、连 CLAUDE.md memory 全回来了。省了我整整一晚上。
> — 刘思源，独立开发者 · ex-Stripe

> 想试 Claude Code 但有 30 多条 Cursor rules，migrate 命令 5 秒全部转换好。零改写。
> — 陈雨桐，多 IDE 用户 · 金融科技

> 我们团队 5 个人都用 Aamira 同步项目规范。新人入职第一天就能拿到全套 review skill 和 cursor rules，省下至少 3 天的上手时间。
> — 王心怡，技术负责人 · 30 人团队

> 我的 coding agent 跨会话能记住我用 pnpm 不用 npm，因为 Memory 同步到云了，每个新会话都从 Aamira 拉。这才是 Agent 应有的体验。
> — 黄伟，A 轮 · Agent 基建

## 常见问题 · FAQ

**跟 Git 比有什么不一样？ / How is this different from Git?**
Git 管代码，Aamira 管 AI 资产 —— Memory / MCP / Agent / Skill。它们是结构化的、需要 IDE 间互译的、必须支持 hash 幂等去重的。Git 不擅长这些。

**数据存在哪？我能信任吗？ / Where does my data live?**
后端基于腾讯 CloudBase，数据按 user_id / org_id 强隔离。所有资产都是原始 JSON，随时能用 `aam restore` 落地到本地，无 vendor lock-in。

**这是开源项目吗？ / Is this open source?**
Aamira 是商业产品。CLI 二进制免费试用、永久免费的个人版；服务端代码不开源，由独立维护者持续运营。企业自托管授权将在团队协作能力发布后开放。

**Agent 怎么调用 Aamira？ / How do agents call Aamira?**
通过 CLI 调用：`aam backup --ide <platform>` 备份指定平台资产，`aam sync` 跨设备同步，`aam restore --ide <platform>` 恢复到指定平台。Agent（Claude / Cursor / Codex）可以把这些命令作为工具直接调用，无需浏览器自动化。

**收费吗？ / Pricing?**
个人版完全免费，含 3 台设备 / 1000 个资产。团队协作版本（按席位计费）将在团队协作能力上线后推出。

## 把你的 AI 资产装进保险箱

**5 分钟接入 · 个人版永久免费 · 跨 IDE 跨设备一致体验**
*Set up in 5 minutes. Personal tier free forever. Consistent across every IDE and device.*

```bash
npm install -g aam-cli@beta
aam login
aam backup
```

---

## 反馈与支持 · Feedback

发现 Bug、想要新功能、或有使用咨询？请在 **[Issues](../../issues)** 提交（Bug 报告请附 `aam --version` 输出与复现步骤）。

安全问题请勿公开提 Issue，发邮件至 `security@aam.dev`。

© 2026 Aamira · 保留所有权利 · Built for the agent era

# FAQ

## Is this open source?

**Aamira is a commercial product**.

- **CLI / Personal**: Free forever, published on npm, source visible via `npm view`
- **Server**: Proprietary, hosted on Tencent Cloud CloudBase
- **Enterprise**: Contact sales, includes SSO / private deploy / SLA

## Is my data safe?

- End-to-end encryption (roadmap M2)
- Current: HTTPS transport + CloudBase built-in KMS at rest
- 100% data ownership — `aam export` anytime
- No third-party sharing; all data on Tencent Cloud Shanghai cluster

## How is this different from Git?

| | Git | Aamira |
|---|---|---|
| Syncs what | Project code | AI configs / Memory / MCP / Skill |
| Scope | Project-level | User-level + Project-level |
| Memory sync | ❌ | ✓ |
| Cross-IDE migration | Manual | `aam migrate` automated |
| Agent invocation | ❌ | ✓ Built-in MCP server |

In short: **Git manages code, Aamira manages AI assets. They're orthogonal and complementary.**

## Can I self-host?

- Current: No
- Enterprise (post-M3): Yes — docker-compose one-click deploy + private COS

## How do agents call Aamira?

Start the MCP server:

```bash
aam mcp serve
```

Then register Aamira as an MCP server in Claude / Cursor's config. See [MCP integration](/docs/mcp).

## What are the quotas?

| | Free | Pro (M2) |
|---|---|---|
| Assets | 1,000 | Unlimited |
| Storage | 100 MB | 5 GB |
| Devices | 5 | Unlimited |
| Memory history versions | 5 | 50 |

## How do I delete my account?

```bash
aam logout
```

To fully delete account + all data: open a "delete account" request at [GitHub Issues · aam-feedback](https://github.com/WanfengzzZ/aam-feedback/issues), processed within 5 business days. If your request contains email or other sensitive info, prefix the issue title with "private" — the maintainer will reply via GitHub direct message.

## Which IDEs are supported?

Current (M0 beta):

- Claude Code ✓
- CodeBuddy ✓
- Cursor ✓

Roadmap (M1):

- Cline
- Windsurf
- Continue
- Roo Code

## How do I report a bug?

- File a [GitHub Issue · aam-feedback](https://github.com/WanfengzzZ/aam-feedback/issues)
- Include `aam --version` output and error screenshots; pick the matching template

## Sales / business contact?

Aamira is currently operated by an independent maintainer with no dedicated business email. For business inquiries, open a [GitHub Issue](https://github.com/WanfengzzZ/aam-feedback/issues) with the title prefix `[business]` — the maintainer will reply via GitHub direct message.

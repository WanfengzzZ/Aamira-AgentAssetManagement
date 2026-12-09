/**
 * Testimonials 数据
 *
 * 注：当前是占位的 persona + 业务真实场景。
 * GA 前会替换为真实早期用户的真实反馈（届时换成真实头像 URL）。
 *
 * 头像策略：
 *   用 DiceBear notionists 风格 — SVG 卡通插画，按 seed 确定性生成。
 *   不依赖人种照片，避免「中文名 + 外国脸」错位问题，也避免冒犯。
 *   真实用户接入时只需把 image URL 换成真照片 URL 即可。
 *   背景色随机但都使用 Notion 风的柔和绿/灰/米色调，与产品设计系统协调。
 */

import type { Locale } from './dictionaries';

export interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
  tags?: string[];
}

/** 生成 DiceBear notionists 头像 URL（按 name 作 seed，确定性） */
function avatar(seed: string): string {
  // notionists 风格 · 透明背景 · 半身像
  // 文档: https://www.dicebear.com/styles/notionists/
  const params = new URLSearchParams({
    seed,
    backgroundColor: 'b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf,c8e6c9,e0e7ff',
    backgroundType: 'solid',
    radius: '50',
  });
  return `https://api.dicebear.com/9.x/notionists/svg?${params.toString()}`;
}

/* ============================================================
 * 英文版（国际化场景，华人 4/9）
 * ============================================================ */
const enTestimonials: Testimonial[] = [
  {
    text: 'Bought a new MacBook. One aam restore — puppeteer MCP, my doc-writer agent, even my CLAUDE.md memories. All back. Saved my whole evening.',
    image: avatar('Siyuan Liu'),
    name: 'Siyuan Liu',
    role: 'Indie hacker · ex-Stripe',
    tags: ['cross-device', 'restore'],
  },
  {
    text: 'Wanted to try Claude Code but had 30+ Cursor rules. Migrate command rendered them all in 5 seconds. Zero rewrite.',
    image: avatar('Yutong Chen'),
    name: 'Yutong Chen',
    role: 'Multi-IDE user · Fintech',
    tags: ['migrate', 'multi-ide'],
  },
  {
    text: 'My coding agent now remembers across sessions that I use pnpm not npm. Memory syncs to cloud — every new session pulls from Aamira.',
    image: avatar('Daniel Park'),
    name: 'Daniel Park',
    role: 'Agent infra engineer',
    tags: ['memory', 'agent-dev'],
  },
  {
    text: 'First time someone treats AI assets as a real resource class. Took me 5 minutes to install — couldn\'t go back after that.',
    image: avatar('Priya Sharma'),
    name: 'Priya Sharma',
    role: 'Founder · early-stage AI',
    tags: ['adoption'],
  },
  {
    text: 'The MCP server design is brilliant — let Claude itself run backup / restore. Saved me half an hour just yesterday.',
    image: avatar('Wei Huang'),
    name: 'Wei Huang',
    role: 'Series A · agent infra',
    tags: ['mcp', 'self-driving'],
  },
  {
    text: 'Onboarded 3 new teammates last week. Each ran aam restore --org once and had every code-review skill, every project rule, instantly.',
    image: avatar('Xinyi Wang'),
    name: 'Xinyi Wang',
    role: 'Tech Lead · 30-person team',
    tags: ['onboarding', 'team'],
  },
  {
    text: 'Doc says "Agent-friendly, human-compatible" — finally a team thinking the right way around. Made me trust the rest of the product.',
    image: avatar('Marcus Reid'),
    name: 'Marcus Reid',
    role: 'ML engineer · freelance',
    tags: ['philosophy'],
  },
  {
    text: 'I have 4 IDEs open daily. Aamira is the first tool that doesn\'t make me pick favorites. Everything just lives in the cloud.',
    image: avatar('Mengxi Zhao'),
    name: 'Mengxi Zhao',
    role: 'Senior dev · agency',
    tags: ['multi-ide'],
  },
  {
    text: 'JSON Schema + OpenAPI? My agent framework integrated Aamira in 2 hours. No scraping. No retry logic. Just reliable.',
    image: avatar('Hao Zhang'),
    name: 'Hao Zhang',
    role: 'Agent platform · DevX',
    tags: ['developer-experience'],
  },
];

/* ============================================================
 * 中文版（华人 6/9）
 * ============================================================ */
const zhTestimonials: Testimonial[] = [
  {
    text: '换了新 MacBook，一条 aam restore — puppeteer MCP、我的 doc-writer agent、连 CLAUDE.md memory 全回来了。省了我整整一晚上。',
    image: avatar('刘思源'),
    name: '刘思源',
    role: '独立开发者 · ex-Stripe',
    tags: ['跨设备', '恢复'],
  },
  {
    text: '想试 Claude Code 但有 30 多条 Cursor rules，migrate 命令 5 秒全部转换好。零改写。',
    image: avatar('陈雨桐'),
    name: '陈雨桐',
    role: '多 IDE 用户 · 金融科技',
    tags: ['迁移', '多 IDE'],
  },
  {
    text: '我们团队 5 个人都用 Aamira 同步项目规范。新人入职第一天就能拿到全套 review skill 和 cursor rules，省下至少 3 天的上手时间。',
    image: avatar('王心怡'),
    name: '王心怡',
    role: '技术负责人 · 30 人团队',
    tags: ['团队', '入职'],
  },
  {
    text: '我的 coding agent 跨会话能记住我用 pnpm 不用 npm，因为 Memory 同步到云了，每个新会话都从 Aamira 拉。这才是 Agent 应有的体验。',
    image: avatar('黄伟'),
    name: '黄伟',
    role: 'A 轮 · Agent 基建',
    tags: ['Memory', 'Agent 开发'],
  },
  {
    text: '从来没见过把 AI 资产当成一类正式资源来管理的产品。装完 5 分钟我就回不去了。',
    image: avatar('Priya Sharma'),
    name: 'Priya Sharma',
    role: '创始人 · AI 早期项目',
    tags: ['采用'],
  },
  {
    text: 'MCP server 那个设计太对了 — 让 Claude 自己 backup / restore。昨天又省了我半小时手动操作。',
    image: avatar('张昊'),
    name: '张昊',
    role: 'Agent 平台 · DevX',
    tags: ['MCP', '自驱动'],
  },
  {
    text: '我每天开 4 个 IDE：Claude Code、Cursor、CodeBuddy、VSCode。Aamira 是第一个不让我选边站的工具，所有东西都在云上。',
    image: avatar('赵梦溪'),
    name: '赵梦溪',
    role: '资深开发 · 自由职业',
    tags: ['多 IDE'],
  },
  {
    text: '文档第一句就是「Agent friendly, human compatible」— 终于有团队反过来想这件事了。让我对整个产品都更信任。',
    image: avatar('Marcus Reid'),
    name: 'Marcus Reid',
    role: 'ML 工程师 · 自由职业',
    tags: ['理念'],
  },
  {
    text: 'JSON Schema + OpenAPI 全开放？我的 agent 框架 2 小时就接好了。不用爬页面、不用 retry，就是靠谱。',
    image: avatar('Daniel Park'),
    name: 'Daniel Park',
    role: 'Agent 平台工程师',
    tags: ['开发者体验'],
  },
];

export function getTestimonials(locale: Locale): Testimonial[] {
  return locale === 'zh' ? zhTestimonials : enTestimonials;
}

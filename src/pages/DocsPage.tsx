/**
 * Docs page · 内置文档系统
 *
 * 路由: /docs/:slug → 渲染 src/docs/<lang>/<slug>.md
 * 设计:
 *   - 左 sidebar 文档列表（i18n 支持，按当前语言）
 *   - 主区域用 markdown-it 渲染（不依赖 react-markdown，包小）
 *   - 默认 slug = 'getting-started'
 *   - 未找到 slug → 404
 */

import { useEffect, useMemo } from 'react';
import { useParams, NavLink, Link, useNavigate } from 'react-router-dom';
import MarkdownIt from 'markdown-it';
import { Book, Terminal, Layers, ArrowRightLeft, Plug, HelpCircle } from 'lucide-react';
import { useI18n } from '../i18n';

// 用 vite glob import 把所有 md 一次性打包进 bundle（小、零运行时 fetch）
const allDocs = import.meta.glob<string>('../docs/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false,
  breaks: false,
});

interface DocItem {
  slug: string;
  icon: JSX.Element;
}

const DOC_ITEMS: DocItem[] = [
  { slug: 'getting-started', icon: <Book size={15} /> },
  { slug: 'cli-reference', icon: <Terminal size={15} /> },
  { slug: 'assets', icon: <Layers size={15} /> },
  { slug: 'migrate', icon: <ArrowRightLeft size={15} /> },
  { slug: 'mcp', icon: <Plug size={15} /> },
  { slug: 'faq', icon: <HelpCircle size={15} /> },
];

export default function DocsPage(): JSX.Element {
  const { t, locale } = useI18n();
  const params = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const slug = params.slug || 'getting-started';

  // 找到匹配的 markdown raw
  const raw = useMemo(() => {
    const key = `../docs/${locale}/${slug}.md`;
    const fallbackKey = `../docs/en/${slug}.md`;
    return allDocs[key] || allDocs[fallbackKey] || null;
  }, [locale, slug]);

  const html = useMemo(() => (raw ? md.render(raw) : ''), [raw]);

  // 滚动到顶部 / 修正 anchor
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // 不存在的 slug → 跳 404
  useEffect(() => {
    if (!raw && slug) {
      navigate('/404', { replace: true });
    }
  }, [raw, slug, navigate]);

  return (
    <main className="layout-pws">
      {/* Sidebar */}
      <aside className="layout-pws__sidebar">
        <div className="layout-pws__sidebar-content">
          <h1
            style={{
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--color-text-tertiary)',
              marginBottom: 'var(--space-3)',
              paddingLeft: 'var(--space-3)',
            }}
          >
            {t('docs.section.guides')}
          </h1>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {DOC_ITEMS.map((item) => (
              <NavLink
                key={item.slug}
                to={`/docs/${item.slug}`}
                className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
              >
                {item.icon}
                <span>{t(`docs.title.${item.slug}` as 'docs.title.getting-started')}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="layout-pws__sidebar-footer">
          {t('docs.help')}{' '}
          <a
            href="https://github.com/WanfengzzZ/aam-feedback/issues"
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--color-accent)' }}
          >
            GitHub Issues
          </a>
          .
        </div>
      </aside>

      {/* Content */}
      <article className="layout-pws__main">
        {raw ? (
          <div
            className="docs-prose"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <div style={{ color: 'var(--color-text-tertiary)' }}>{t('ws.loading')}</div>
        )}

        {/* Footer · 上下页 */}
        <DocFooter slug={slug} />
      </article>
    </main>
  );
}

function DocFooter({ slug }: { slug: string }): JSX.Element {
  const { t } = useI18n();
  const idx = DOC_ITEMS.findIndex((i) => i.slug === slug);
  const prev = idx > 0 ? DOC_ITEMS[idx - 1] : null;
  const next = idx >= 0 && idx < DOC_ITEMS.length - 1 ? DOC_ITEMS[idx + 1] : null;

  return (
    <div
      style={{
        marginTop: 'var(--space-8)',
        paddingTop: 'var(--space-5)',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        justifyContent: 'space-between',
        gap: 'var(--space-4)',
      }}
    >
      {prev ? (
        <Link
          to={`/docs/${prev.slug}`}
          style={{
            flex: 1,
            padding: 'var(--space-3) var(--space-4)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)',
            textDecoration: 'none',
            color: 'inherit',
            fontSize: 13,
          }}
        >
          <div style={{ color: 'var(--color-text-tertiary)', fontSize: 11, marginBottom: 4 }}>
            {t('docs.prev')}
          </div>
          <div style={{ color: 'var(--color-text-primary)' }}>
            ← {t(`docs.title.${prev.slug}` as 'docs.title.getting-started')}
          </div>
        </Link>
      ) : (
        <div style={{ flex: 1 }} />
      )}
      {next ? (
        <Link
          to={`/docs/${next.slug}`}
          style={{
            flex: 1,
            padding: 'var(--space-3) var(--space-4)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)',
            textDecoration: 'none',
            color: 'inherit',
            fontSize: 13,
            textAlign: 'right',
          }}
        >
          <div style={{ color: 'var(--color-text-tertiary)', fontSize: 11, marginBottom: 4 }}>
            {t('docs.next')}
          </div>
          <div style={{ color: 'var(--color-text-primary)' }}>
            {t(`docs.title.${next.slug}` as 'docs.title.getting-started')} →
          </div>
        </Link>
      ) : (
        <div style={{ flex: 1 }} />
      )}
    </div>
  );
}

/**
 * Legal pages — Terms of Service & Privacy Policy
 *
 * 都用 LegalLayout 包装；内容从 src/legal/{zh,en}/{terms,privacy}.md 加载。
 * 复用 docs-prose 排版（与文档站一致）。
 */

import { useMemo } from 'react';
import MarkdownIt from 'markdown-it';
import { LegalLayout } from '../components/LegalLayout';
import { useI18n } from '../i18n';

const allLegal = import.meta.glob<string>('../legal/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const md = new MarkdownIt({ html: false, linkify: true, breaks: false });

function useLegalDoc(slug: 'terms' | 'privacy'): string {
  const { locale } = useI18n();
  return useMemo(() => {
    const key = `../legal/${locale}/${slug}.md`;
    const fallback = `../legal/en/${slug}.md`;
    const raw = allLegal[key] || allLegal[fallback] || '';
    // 提取首行 #title 之后的内容（标题已用 LegalLayout 单独渲染）
    return md.render(raw.replace(/^#\s+.+\n+/, ''));
  }, [locale, slug]);
}

export function TermsPage(): JSX.Element {
  const { t } = useI18n();
  const html = useLegalDoc('terms');
  return (
    <LegalLayout title={t('legal.terms.title')} lastUpdated={t('legal.last_updated')}>
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </LegalLayout>
  );
}

export function PrivacyPage(): JSX.Element {
  const { t } = useI18n();
  const html = useLegalDoc('privacy');
  return (
    <LegalLayout title={t('legal.privacy.title')} lastUpdated={t('legal.last_updated')}>
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </LegalLayout>
  );
}

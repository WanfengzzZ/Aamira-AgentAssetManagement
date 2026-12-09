/**
 * DocsHeader — 文档站（/docs/*）使用
 *
 * 结构：
 *   左：LogoMark + 'Aamira'（仅短名，隐藏副标题）+ 「文档」标识
 *   右：「← 返回首页」link + 语言/主题切换
 */

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';
import { LangToggle } from './LangToggle';
import { ThemeToggle } from './ThemeToggle';
import { LogoMark } from './LogoMark';

export function DocsHeader(): JSX.Element {
  const { t } = useI18n();

  return (
    <header className="header">
      <div className="header__left">
        <Link to="/" className="header__brand" aria-label={t('header.brand.short')}>
          <LogoMark size={24} aria-label="" />
          <span className="header__brand-text-short" style={{ display: 'inline' }}>
            {t('header.brand.short')}
          </span>
        </Link>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            padding: '2px 8px',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xs)',
          }}
        >
          {t('header.docs')}
        </span>
      </div>

      <div className="header__actions">
        <LangToggle />
        <ThemeToggle />
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 13,
            color: 'var(--color-text-secondary)',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={14} /> {t('header.back_home')}
        </Link>
      </div>
    </header>
  );
}

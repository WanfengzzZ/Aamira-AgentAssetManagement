/**
 * SiteFooter — 公开页（HomePage / CliPage / Terms / Privacy）共用底部
 *
 * 设计：
 * - 6 个链接行：CLI / 文档 / 控制台 / 反馈 / 服务条款 / 隐私协议
 * - 版权 + tagline
 * - 当 showBackHome=true（默认）时，顶部多一条「← 首页」行，方便深页快速回根
 *   首页本身传 showBackHome={false} 避免自返
 *
 * 反馈链接当前指向 aam-feedback issues，邮箱链接已废弃（私域无企业邮箱）
 */

import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';

const FEEDBACK_URL = 'https://github.com/WanfengzzZ/aam-feedback/issues';

interface Props {
  /** 是否在顶部显示「← 首页」入口；默认根据当前路由自动判断（非根路径显示） */
  showBackHome?: boolean;
}

export function SiteFooter({ showBackHome }: Props): JSX.Element {
  const { t } = useI18n();
  const { pathname } = useLocation();
  // 默认行为：非首页都展示「← 首页」
  const shouldShowBack = showBackHome ?? pathname !== '/';

  return (
    <footer
      style={{
        padding: 'var(--space-8) var(--space-6)',
        textAlign: 'center',
        color: 'var(--color-text-tertiary)',
        fontSize: 13,
        borderTop: '1px solid var(--color-border)',
      }}
    >
      {shouldShowBack && (
        <div
          style={{
            paddingBottom: 'var(--space-5)',
            marginBottom: 'var(--space-5)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--color-text-secondary)',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={14} aria-hidden />
            {t('footer.back_home')}
          </Link>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          gap: 'var(--space-5)',
          justifyContent: 'center',
          marginBottom: 'var(--space-3)',
          flexWrap: 'wrap',
        }}
      >
        <Link to="/cli" style={{ color: 'inherit' }}>
          {t('footer.cli')}
        </Link>
        <Link to="/docs" style={{ color: 'inherit' }}>
          {t('footer.docs')}
        </Link>
        <Link to="/login" style={{ color: 'inherit' }}>
          {t('header.console')}
        </Link>
        <a
          href={FEEDBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'inherit' }}
        >
          {t('footer.feedback')}
        </a>
        <Link to="/terms" style={{ color: 'inherit' }}>
          {t('footer.terms')}
        </Link>
        <Link to="/privacy" style={{ color: 'inherit' }}>
          {t('footer.privacy')}
        </Link>
      </div>
      <p style={{ marginBottom: 4 }}>{t('footer.copyright')}</p>
      <p style={{ fontSize: 12, opacity: 0.7 }}>{t('footer.tagline')}</p>
    </footer>
  );
}

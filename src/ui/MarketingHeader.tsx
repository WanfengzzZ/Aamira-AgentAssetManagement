/**
 * MarketingHeader — 官网公开页专用（首页 / CLI / 文档 / Terms / Privacy）
 *
 * 与私有版的区别：官网无登录态，CTA 一律指向 /cli（安装 CLI），
 * 不渲染 UserMenu / 控制台入口。
 */

import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { LangToggle } from './LangToggle';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './Button';
import { LogoMark } from './LogoMark';

export function MarketingHeader(): JSX.Element {
  const { t } = useI18n();
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header__left">
        <Link to="/" className="header__brand" aria-label={t('header.brand.full')}>
          <LogoMark size={24} aria-label="" />
          <span className="header__brand-text-full">{t('header.brand.full')}</span>
          <span className="header__brand-text-short" aria-hidden>
            {t('header.brand.short')}
          </span>
        </Link>

        <nav className="header__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `header__link ${isActive ? 'is-active' : ''}`}
          >
            {t('header.home')}
          </NavLink>
          <NavLink
            to="/cli"
            className={({ isActive }) => `header__link ${isActive ? 'is-active' : ''}`}
          >
            {t('header.cli')}
          </NavLink>
          <NavLink
            to="/docs"
            className={({ isActive }) => `header__link ${isActive ? 'is-active' : ''}`}
          >
            {t('header.docs')}
          </NavLink>
        </nav>
      </div>

      <div className="header__actions">
        <LangToggle />
        <ThemeToggle />
        <Button variant="primary" size="sm" onClick={() => navigate('/cli')}>
          {t('header.try_free')}
        </Button>
      </div>
    </header>
  );
}

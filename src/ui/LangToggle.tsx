import { useI18n } from '../i18n';

/** 中英语言切换按钮（与 ThemeToggle 视觉对齐） */
export function LangToggle(): JSX.Element {
  const { locale, setLocale, t } = useI18n();
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
      title={locale === 'zh' ? 'Switch to English' : '切换到中文'}
      aria-label={locale === 'zh' ? 'Switch to English' : '切换到中文'}
      style={{ fontSize: 12, fontWeight: 600 }}
    >
      {t('header.lang.toggle')}
    </button>
  );
}

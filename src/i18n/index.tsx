/**
 * i18n · 极简中英双语系统
 *
 * 设计原则：
 * - 不引入 i18next（300KB+）；用 React Context + 静态 dictionary 即可
 * - 所有 string 集中在 dictionaries.ts，便于翻译协作
 * - 切换语言时持久化到 localStorage，下次访问保持
 * - 类型安全：t() 函数会校验 key 必须存在
 */

import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import type { Dictionary, Locale } from './dictionaries';
import { dictionaries } from './dictionaries';

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  /**
   * Translate by key, with optional template variable interpolation.
   * Example: t('login.subtitle.otp', { email: 'a@b.com' })
   * Replaces all `{name}` occurrences in the dict value.
   */
  t: (key: keyof Dictionary, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'aam-locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh';
  const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
  if (saved === 'zh' || saved === 'en') return saved;
  // 跟随浏览器语言
  const browserLang = navigator.language.toLowerCase();
  return browserLang.startsWith('zh') ? 'zh' : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }): JSX.Element {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);

  const setLocale = (l: Locale): void => {
    setLocaleState(l);
    localStorage.setItem(STORAGE_KEY, l);
  };

  const t = useMemo(() => {
    const dict = dictionaries[locale];
    return (key: keyof Dictionary, vars?: Record<string, string | number>): string => {
      const raw = dict[key] ?? (dictionaries.en[key] ?? key);
      if (!vars) return raw;
      return raw.replace(/\{(\w+)\}/g, (_, name: string) =>
        name in vars ? String(vars[name]) : `{${name}}`,
      );
    };
  }, [locale]);

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}

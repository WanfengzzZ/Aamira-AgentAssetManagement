/**
 * Theme context — 浅色 / 深色 两态切换
 *
 * 行为：
 *   - 首次访问：localStorage 无值 → 取 prefers-color-scheme 解析为 light/dark（落到具体值）
 *   - 用户点击：直接 toggle light ↔ dark（不再保留 system 中间态）
 *   - 写到 <html data-theme="light|dark"> 让 tokens.css 切换
 *   - 持久化到 localStorage 'aam-theme'
 *
 * 设计说明：去掉了 system 三态循环（用户反馈：点一次就该切换，不该需要点两次）。
 * 跟随系统主题改由首次访问时一次性解析；之后用户的显式选择优先。
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'aam-theme';

function detectInitialTheme(): Theme {
  if (typeof localStorage !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function applyToDom(theme: Theme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }): JSX.Element {
  const [theme, setThemeState] = useState<Theme>(detectInitialTheme);

  useEffect(() => {
    applyToDom(theme);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, theme);
    }
  }, [theme]);

  function toggle(): void {
    setThemeState((t) => (t === 'light' ? 'dark' : 'light'));
  }

  function setTheme(t: Theme): void {
    setThemeState(t);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be inside <ThemeProvider>');
  return ctx;
}

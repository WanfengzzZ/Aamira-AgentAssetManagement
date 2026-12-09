/**
 * 法律页面共用 Layout
 *
 * 用 layout-pws 类似的居中样式，但不带左侧 sidebar。
 * 标题、最后更新日期、长文本排版（与 .docs-prose 共用样式）。
 */

import type { ReactNode } from 'react';

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalLayout({ title, lastUpdated, children }: LegalLayoutProps): JSX.Element {
  return (
    <main
      style={{
        flex: 1,
        padding: 'var(--space-9) var(--space-6) var(--space-10)',
        maxWidth: 800,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ marginBottom: 'var(--space-7)' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 'var(--space-2)' }}>{title}</h1>
        <p
          style={{
            color: 'var(--color-text-tertiary)',
            fontSize: 13,
            margin: 0,
          }}
        >
          {lastUpdated}
        </p>
      </div>
      <div className="docs-prose">{children}</div>
    </main>
  );
}

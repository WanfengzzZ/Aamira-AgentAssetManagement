import type { ReactNode } from 'react';

type BadgeVariant = 'default' | 'accent' | 'success' | 'warn';

export function Badge({
  variant = 'default',
  children,
}: {
  variant?: BadgeVariant;
  children: ReactNode;
}): JSX.Element {
  const cls = ['badge', variant !== 'default' ? `badge--${variant}` : ''].filter(Boolean).join(' ');
  return <span className={cls}>{children}</span>;
}

import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';

export default function NotFoundPage(): JSX.Element {
  const { t } = useI18n();
  return (
    <main
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-8)',
        textAlign: 'center',
        gap: 'var(--space-4)',
        minHeight: 'calc(100vh - 56px)',
      }}
    >
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-text-tertiary)' }}>
        404
      </p>
      <h1 style={{ fontSize: 32, fontWeight: 600, color: 'var(--color-text-primary)' }}>
        {t('nf.title')}
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', maxWidth: 420 }}>{t('nf.subtitle')}</p>
      <Link
        to="/"
        style={{
          marginTop: 'var(--space-4)',
          padding: '10px 20px',
          background: 'var(--color-accent-button-bg)',
          color: 'var(--color-accent-fg)',
          borderRadius: 'var(--radius-md)',
          textDecoration: 'none',
          fontSize: 14,
          fontWeight: 500,
        }}
      >
        {t('nf.back')}
      </Link>
    </main>
  );
}

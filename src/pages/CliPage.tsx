/**
 * CliPage · CLI 安装 / 命令参考 / Agent 集成指引
 *
 * 替代之前重复的 /downloads 页面，是 Aamira CLI 的真"产品文档"页：
 *   - 安装步骤
 *   - 支持平台
 *   - 9 个常用命令一览
 *   - MCP server 模式
 *   - 跳转完整文档站
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Terminal,
  Apple,
  Server as ServerIcon,
  Box,
  ChevronRight,
  ExternalLink,
  Bot,
} from 'lucide-react';
import { Badge } from '../ui';
import { SiteFooter } from '../ui/SiteFooter';
import { useI18n } from '../i18n';

export default function CliPage(): JSX.Element {
  const { t } = useI18n();

  const commands: Array<{ name: string; desc: string }> = [
    { name: t('cli.cmd.login.name'), desc: t('cli.cmd.login.desc') },
    { name: t('cli.cmd.backup.name'), desc: t('cli.cmd.backup.desc') },
    { name: t('cli.cmd.restore.name'), desc: t('cli.cmd.restore.desc') },
    { name: t('cli.cmd.sync.name'), desc: t('cli.cmd.sync.desc') },
    { name: t('cli.cmd.migrate.name'), desc: t('cli.cmd.migrate.desc') },
    { name: t('cli.cmd.export.name'), desc: t('cli.cmd.export.desc') },
    { name: t('cli.cmd.record.name'), desc: t('cli.cmd.record.desc') },
    { name: t('cli.cmd.whoami.name'), desc: t('cli.cmd.whoami.desc') },
    { name: t('cli.cmd.logout.name'), desc: t('cli.cmd.logout.desc') },
  ];

  return (
    <main style={{ flex: 1, paddingBottom: 'var(--space-8)' }}>
      {/* ============ HERO ============ */}
      <section
        style={{
          textAlign: 'center',
          padding: '80px var(--space-6) 56px',
          maxWidth: 880,
          margin: '0 auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: 'var(--space-3)' }}
        >
          <Badge variant="accent">
            <Terminal size={12} style={{ marginRight: 4, display: 'inline' }} />
            {t('cli.eyebrow')}
          </Badge>
        </motion.div>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(32px, 5.5vw, 56px)',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-3)',
          }}
        >
          {t('cli.title')}
        </h1>
        <p
          style={{
            color: 'var(--color-text-secondary)',
            fontSize: 'clamp(15px, 1.8vw, 17px)',
            lineHeight: 1.6,
            maxWidth: 600,
            margin: '0 auto',
          }}
        >
          {t('cli.subtitle')}
        </p>
      </section>

      {/* ============ Quick install ============ */}
      <section style={{ padding: '0 var(--space-6) 64px', maxWidth: 880, margin: '0 auto' }}>
        <h2
          style={{
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            marginBottom: 'var(--space-4)',
          }}
        >
          {t('cli.install.title')}
        </h2>

        <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <InstallStep
            num="1"
            label={t('cli.install.step1.label')}
            content={
              <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
                {t('cli.install.step1.value')}
              </p>
            }
          />
          <InstallStep
            num="2"
            label={t('cli.install.step2.label')}
            content={<CodeBlock>{'$ npm install -g aam-cli@beta'}</CodeBlock>}
          />
          <InstallStep
            num="3"
            label={t('cli.install.step3.label')}
            content={<CodeBlock>{t('cli.install.step3.code')}</CodeBlock>}
          />
        </ol>
      </section>

      {/* ============ Platforms ============ */}
      <section
        style={{
          background: 'var(--color-surface-sunken)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          padding: '48px var(--space-6)',
        }}
      >
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <h2
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              marginBottom: 'var(--space-4)',
              textAlign: 'center',
            }}
          >
            {t('cli.platforms.title')}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-3)',
            }}
          >
            <PlatformCard icon={<Apple size={20} />} label={t('cli.platforms.macos')} />
            <PlatformCard icon={<ServerIcon size={20} />} label={t('cli.platforms.linux')} />
            <PlatformCard icon={<Box size={20} />} label={t('cli.platforms.windows')} />
          </div>
        </div>
      </section>

      {/* ============ Commands ============ */}
      <section style={{ padding: '80px var(--space-6) 48px', maxWidth: 880, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(24px, 3vw, 32px)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-2)',
              letterSpacing: '-0.01em',
            }}
          >
            {t('cli.commands.title')}
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 14 }}>
            {t('cli.commands.subtitle')}
          </p>
        </div>

        <div
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}
        >
          {commands.map((cmd, i) => (
            <CommandRow key={cmd.name} cmd={cmd} isLast={i === commands.length - 1} />
          ))}
        </div>
      </section>

      {/* ============ MCP server callout ============ */}
      <section style={{ padding: '32px var(--space-6) 64px', maxWidth: 880, margin: '0 auto' }}>
        <div
          style={{
            background: 'var(--color-accent-subtle)',
            border: '1px solid transparent',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-6)',
            display: 'flex',
            gap: 'var(--space-4)',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              flexShrink: 0,
              width: 44,
              height: 44,
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-accent-button-bg)',
              color: 'var(--color-accent-fg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bot size={22} />
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: 4,
              }}
            >
              {t('cli.mcp.title')}
            </h3>
            <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 'var(--space-3)' }}>
              {t('cli.mcp.desc')}
            </p>
            <CodeBlock>{'$ aam mcp serve\n  ✓ MCP server on :8421'}</CodeBlock>
          </div>
        </div>
      </section>

      {/* ============ Docs link ============ */}
      <section style={{ padding: '0 var(--space-6) 32px', maxWidth: 880, margin: '0 auto' }}>
        <Link
          to="/docs"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--space-4) var(--space-5)',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            color: 'var(--color-text-primary)',
            textDecoration: 'none',
            transition: 'border-color var(--duration-fast) var(--ease-out)',
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>
              {t('cli.docs.title')}
            </div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
              {t('cli.docs.desc')}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--color-accent)',
              fontSize: 13,
              fontWeight: 500,
              flexShrink: 0,
            }}
          >
            {t('cli.docs.link')}
            <ExternalLink size={14} />
          </div>
        </Link>
      </section>

      <div style={{ height: 'var(--space-6)' }} />
      <SiteFooter />
    </main>
  );
}

/* ============ 内部辅助组件 ============ */

function InstallStep({
  num,
  label,
  content,
}: {
  num: string;
  label: string;
  content: React.ReactNode;
}): JSX.Element {
  return (
    <li
      style={{
        display: 'flex',
        gap: 'var(--space-4)',
        padding: 'var(--space-4)',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'var(--color-accent-subtle)',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 13,
          fontWeight: 700,
          fontFamily: 'var(--font-mono)',
        }}
      >
        {num}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-2)',
          }}
        >
          {label}
        </div>
        {content}
      </div>
    </li>
  );
}

function CodeBlock({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <pre
      style={{
        margin: 0,
        padding: 'var(--space-3) var(--space-4)',
        background: 'var(--color-inverse-bg)',
        color: 'var(--color-inverse-text)',
        border: '1px solid var(--color-inverse-border)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        lineHeight: 1.55,
        overflow: 'auto',
        whiteSpace: 'pre-wrap',
      }}
    >
      {children}
    </pre>
  );
}

function PlatformCard({ icon, label }: { icon: React.ReactNode; label: string }): JSX.Element {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-3) var(--space-4)',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div
        style={{
          color: 'var(--color-accent)',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <span style={{ fontSize: 13, color: 'var(--color-text-primary)' }}>{label}</span>
    </div>
  );
}

function CommandRow({ cmd, isLast }: { cmd: { name: string; desc: string }; isLast: boolean }): JSX.Element {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-4)',
        padding: 'var(--space-4) var(--space-5)',
        borderBottom: isLast ? 'none' : '1px solid var(--color-border)',
      }}
    >
      <code
        style={{
          flexShrink: 0,
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: 'var(--color-accent)',
          fontWeight: 500,
          minWidth: 200,
        }}
      >
        {cmd.name}
      </code>
      <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', flex: 1, lineHeight: 1.5 }}>
        {cmd.desc}
      </span>
      <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  Bot,
  Users,
  ArrowRight,
  ArrowRightLeft,
  Sparkles,
  Code2,
  Layers,
  Boxes,
  Server,
  FileJson,
  AlertCircle,
  Hash,
  Cloud,
  BookOpen,
  Activity,
} from 'lucide-react';
import { Button, Badge } from '../ui';
import { Spotlight } from '../ui/Spotlight';
import { SiteFooter } from '../ui/SiteFooter';
import { useI18n } from '../i18n';
import { getTestimonials } from '../i18n/testimonials';
import { TestimonialColumns } from '../components/TestimonialColumns';

/* ============================================================
 * HomePage · 国际科技产品风格
 * - i18n 双语
 * - Hero 用 Spotlight + 网格背景
 * - Features 用不对称 6 列网格 + lucide 图标
 * - Testimonials 纵向滚动轮播
 * ============================================================ */
export default function HomePage(): JSX.Element {
  const { t, locale } = useI18n();
  const testimonials = getTestimonials(locale);

  // 精选 9 条 → 3 列轮播（每列 3 条），高度控制在 ~2.5 张卡片
  // 桌面端展示 3 列；平板降为 2 列；移动端 1 列（由 .hide-on-tablet / .hide-on-mobile 控制）
  const col1 = testimonials.slice(0, 3);
  const col2 = testimonials.slice(3, 6);
  const col3 = testimonials.slice(6, 9);

  return (
    <main style={{ flex: 1 }}>
      <HeroSection />
      <AIBar />
      <ProblemSection />
      <FeaturesSection />
      <WorkflowSection />
      <AgentNativeSection />

      {/* ==================== Testimonials（轮播） ==================== */}
      <section
        style={{
          padding: '72px var(--space-6) 56px',
          maxWidth: 1280,
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <SectionHeader eyebrow={t('tm.eyebrow')} title={t('tm.title')} subtitle={t('tm.subtitle')} />
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 'var(--space-4)',
            marginTop: 'var(--space-8)',
            maxHeight: 540,
            overflow: 'hidden',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)',
            maskImage:
              'linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)',
          }}
        >
          <TestimonialColumns testimonials={col1} duration={28} />
          <TestimonialColumns
            testimonials={col2}
            duration={36}
            className="hide-on-mobile"
          />
          <TestimonialColumns
            testimonials={col3}
            duration={32}
            className="hide-on-tablet"
          />
        </div>
      </section>

      <FaqSection />
      <FinalCta />
      <SiteFooter showBackHome={false} />
    </main>
  );
}

/* ============================================================
 * Hero
 * ============================================================ */
function HeroSection(): JSX.Element {
  const { t } = useI18n();
  const consoleHref = '/cli';
  return (
    <section
      style={{
        position: 'relative',
        padding: '112px var(--space-6) 80px',
        textAlign: 'center',
        overflow: 'hidden',
        isolation: 'isolate',
      }}
    >
      <GridBackground />
      <Spotlight size={700} color="var(--color-accent)" hoverOnly={false} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 920, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 'var(--space-4)' }}
        >
          <Badge variant="accent">
            <Sparkles size={12} style={{ marginRight: 4, display: 'inline' }} />
            {t('hero.badge')}
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(40px, 7vw, 72px)',
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            marginBottom: 'var(--space-4)',
            color: 'var(--color-text-primary)',
          }}
        >
          <span style={{ color: 'var(--color-text-primary)' }}>{t('hero.title.line1')}</span>
          <br />
          <span className="hero-title-gradient">{t('hero.title.line2')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            color: 'var(--color-text-secondary)',
            maxWidth: 660,
            margin: '0 auto var(--space-2)',
            lineHeight: 1.6,
          }}
        >
          {t('hero.subtitle')}
        </motion.p>
        <p style={{ color: 'var(--color-text-tertiary)', fontSize: 13, marginBottom: 'var(--space-6)' }}>
          {t('hero.tagline')}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link to={consoleHref}>
            <Button variant="primary" size="lg">
              {t('hero.cta.primary')}
              <ArrowRight size={16} style={{ marginLeft: 4 }} />
            </Button>
          </Link>
          <Link to="/cli">
            <Button variant="secondary" size="lg">
              {t('hero.cta.secondary')}
            </Button>
          </Link>
        </motion.div>

        <motion.pre
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            marginTop: 'var(--space-8)',
            padding: 'var(--space-3) var(--space-4)',
            display: 'inline-block',
            background: 'var(--color-inverse-bg)',
            color: 'var(--color-inverse-text)',
            border: '1px solid var(--color-inverse-border)',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {t('hero.code.install')}
        </motion.pre>
      </div>
    </section>
  );
}

function GridBackground(): JSX.Element {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black 50%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black 50%, transparent 100%)',
        opacity: 0.6,
        zIndex: -1,
      }}
    />
  );
}

/* ============================================================
 * AI Bar
 * ============================================================ */
function AIBar(): JSX.Element {
  const { t } = useI18n();
  return (
    <section
      style={{
        padding: 'var(--space-5) var(--space-6)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-surface-sunken)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          <FeatureChip icon={<Bot size={20} />} label={t('ai.feat1.label')} desc={t('ai.feat1.desc')} />
          <FeatureChip icon={<Layers size={20} />} label={t('ai.feat2.label')} desc={t('ai.feat2.desc')} />
          <FeatureChip icon={<Code2 size={20} />} label={t('ai.feat3.label')} desc={t('ai.feat3.desc')} />
          <FeatureChip icon={<Boxes size={20} />} label={t('ai.feat4.label')} desc={t('ai.feat4.desc')} />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * Problem
 * ============================================================ */
function ProblemSection(): JSX.Element {
  const { t } = useI18n();
  return (
    <section style={{ padding: '96px var(--space-6) 64px', maxWidth: 1080, margin: '0 auto' }}>
      <SectionHeader eyebrow={t('problem.eyebrow')} title={t('problem.title')} subtitle={t('problem.subtitle')} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-4)',
          marginTop: 'var(--space-8)',
        }}
      >
        <ProblemCard
          beforeLabel={t('problem.before')}
          afterLabel={t('problem.after')}
          problem={t('problem.case1.problem')}
          solution={t('problem.case1.solution')}
        />
        <ProblemCard
          beforeLabel={t('problem.before')}
          afterLabel={t('problem.after')}
          problem={t('problem.case2.problem')}
          solution={t('problem.case2.solution')}
        />
        <ProblemCard
          beforeLabel={t('problem.before')}
          afterLabel={t('problem.after')}
          problem={t('problem.case3.problem')}
          solution={t('problem.case3.solution')}
        />
      </div>
    </section>
  );
}

/* ============================================================
 * Features · 不对称 6 列网格
 * ============================================================ */
function FeaturesSection(): JSX.Element {
  const { t } = useI18n();
  return (
    <section
      style={{
        padding: '64px var(--space-6) 96px',
        background: 'var(--color-surface-sunken)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <SectionHeader
          eyebrow={t('features.eyebrow')}
          title={t('features.title')}
          subtitle={t('features.subtitle')}
        />

        <div
          style={{
            marginTop: 'var(--space-8)',
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 'var(--space-3)',
          }}
          className="features-grid"
        >
          {/* Cell 1 — 100% Customizable (col-span 2) */}
          <FeatureBlock spanCols={2}>
            <div style={{ padding: 'var(--space-6) var(--space-4)', textAlign: 'center' }}>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  lineHeight: 1,
                  marginBottom: 4,
                  fontFamily: 'var(--font-serif)',
                }}
              >
                {t('features.customizable.title')}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: 'var(--color-accent)',
                  marginBottom: 'var(--space-2)',
                }}
              >
                {t('features.customizable.subtitle')}
              </div>
              <div
                aria-hidden
                style={{
                  height: 2,
                  width: 80,
                  background:
                    'linear-gradient(to right, transparent, var(--color-accent), transparent)',
                  margin: '0 auto var(--space-3)',
                }}
              />
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.55,
                  margin: 0,
                  maxWidth: 240,
                  marginInline: 'auto',
                }}
              >
                {t('features.customizable.desc')}
              </p>
            </div>
          </FeatureBlock>

          {/* Cell 2 — Secure by default (col-span 2) · 同心圆 */}
          <FeatureBlock spanCols={2}>
            <div style={{ padding: 'var(--space-6) var(--space-4)', textAlign: 'center' }}>
              <ConcentricRings>
                <Shield size={32} strokeWidth={1.5} style={{ color: 'var(--color-accent)' }} />
              </ConcentricRings>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  marginTop: 'var(--space-4)',
                  marginBottom: 'var(--space-1)',
                }}
              >
                {t('features.secure.title')}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                {t('features.secure.desc')}
              </p>
            </div>
          </FeatureBlock>

          {/* Cell 3 — Faster than light (col-span 2) · 折线图 */}
          <FeatureBlock spanCols={2}>
            <div style={{ padding: 'var(--space-6) var(--space-4)' }}>
              <SparkChart />
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  marginTop: 'var(--space-4)',
                  marginBottom: 'var(--space-1)',
                }}
              >
                {t('features.fast.title')}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                {t('features.fast.desc')}
              </p>
            </div>
          </FeatureBlock>

          {/* Cell 4 — AI Agents (col-span 3) · 终端模拟 */}
          <FeatureBlock spanCols={3}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-4)',
                padding: 'var(--space-6)',
                alignItems: 'center',
              }}
              className="feature-split"
            >
              <div>
                <ConcentricRings small>
                  <Bot size={20} strokeWidth={1.5} style={{ color: 'var(--color-accent)' }} />
                </ConcentricRings>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 'var(--space-3)', marginBottom: 4 }}>
                  {t('features.agents.title')}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  {t('features.agents.desc')}
                </p>
              </div>
              <TerminalMockup />
            </div>
          </FeatureBlock>

          {/* Cell 5 — Team (col-span 3) · 头像团队 */}
          <FeatureBlock spanCols={3}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-4)',
                padding: 'var(--space-6)',
                alignItems: 'center',
              }}
              className="feature-split"
            >
              <div>
                <ConcentricRings small>
                  <Users size={20} strokeWidth={1.5} style={{ color: 'var(--color-accent)' }} />
                </ConcentricRings>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 'var(--space-3)', marginBottom: 4 }}>
                  {t('features.team.title')}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  {t('features.team.desc')}
                </p>
              </div>
              <TeamMockup />
            </div>
          </FeatureBlock>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * Workflow
 * ============================================================ */
function WorkflowSection(): JSX.Element {
  const { t } = useI18n();
  return (
    <section style={{ padding: '96px var(--space-6) 64px', maxWidth: 1080, margin: '0 auto' }}>
      <SectionHeader
        eyebrow={t('workflow.eyebrow')}
        title={t('workflow.title')}
        subtitle={t('workflow.subtitle')}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'var(--space-4)',
          marginTop: 'var(--space-8)',
        }}
      >
        <WorkflowStep
          step="01"
          title={t('workflow.step1.title')}
          desc={t('workflow.step1.desc')}
          code={'$ aam backup\n  Scanned 3 IDEs · 23 assets\n  ✓ Uploaded · 3 new, 20 unchanged'}
        />
        <WorkflowStep
          step="02"
          title={t('workflow.step2.title')}
          desc={t('workflow.step2.desc')}
          code={'$ aam migrate cursor claude\n  ✓ Rendered 8 rules → ~/.claude/agents/\n  ⊘ Skipped 2 (skill: not supported)'}
        />
        <WorkflowStep
          step="03"
          title={t('workflow.step3.title')}
          desc={t('workflow.step3.desc')}
          code={'$ aam restore --ide claude\n  ✓ Restored 23 assets\n  → ~/.claude ready in 1.2s'}
        />
      </div>
    </section>
  );
}

/* ============================================================
 * Agent Native
 * ============================================================ */
function AgentNativeSection(): JSX.Element {
  const { t } = useI18n();
  const items = [
    { icon: <Server size={18} />, title: t('agent.feat1.title'), desc: t('agent.feat1.desc') },
    { icon: <FileJson size={18} />, title: t('agent.feat2.title'), desc: t('agent.feat2.desc') },
    { icon: <AlertCircle size={18} />, title: t('agent.feat3.title'), desc: t('agent.feat3.desc') },
    { icon: <Hash size={18} />, title: t('agent.feat4.title'), desc: t('agent.feat4.desc') },
    { icon: <Cloud size={18} />, title: t('agent.feat5.title'), desc: t('agent.feat5.desc') },
    { icon: <BookOpen size={18} />, title: t('agent.feat6.title'), desc: t('agent.feat6.desc') },
    { icon: <Activity size={18} />, title: t('agent.feat7.title'), desc: t('agent.feat7.desc') },
    { icon: <ArrowRightLeft size={18} />, title: t('agent.feat8.title'), desc: t('agent.feat8.desc') },
  ];
  return (
    <section
      style={{
        padding: '96px var(--space-6) 64px',
        background: 'var(--color-surface-sunken)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
          <Badge variant="accent">
            <Bot size={12} style={{ marginRight: 4, display: 'inline' }} />
            {t('agent.badge')}
          </Badge>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 600,
              marginTop: 'var(--space-3)',
              marginBottom: 'var(--space-3)',
              letterSpacing: '-0.01em',
              lineHeight: 1.15,
            }}
          >
            {t('agent.title.line1')}
            <br />
            <span style={{ color: 'var(--color-accent)' }}>{t('agent.title.line2')}</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, lineHeight: 1.6 }}>
            {t('agent.subtitle')}
          </p>
        </div>
        <div
          style={{
            marginTop: 'var(--space-8)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-3)',
          }}
          className="agent-feat-grid"
        >
          {items.map((it) => (
            <div
              key={it.title}
              style={{
                padding: 'var(--space-4)',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-accent-subtle)',
                  color: 'var(--color-accent)',
                  marginBottom: 'var(--space-3)',
                }}
              >
                {it.icon}
              </div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{it.title}</div>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                {it.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * FAQ
 * ============================================================ */
function FaqSection(): JSX.Element {
  const { t } = useI18n();
  const items = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
  ];
  return (
    <section style={{ padding: '64px var(--space-6) 64px', maxWidth: 760, margin: '0 auto' }}>
      <SectionHeader eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
        {items.map((it, idx) => (
          <FaqItem key={it.q} q={it.q} a={it.a} defaultOpen={idx === 0} />
        ))}
      </div>
    </section>
  );
}

/* ============================================================
 * Final CTA
 * ============================================================ */
function FinalCta(): JSX.Element {
  const { t } = useI18n();
  const consoleHref = '/cli';
  return (
    <section
      style={{
        padding: '96px var(--space-6)',
        textAlign: 'center',
        background: 'var(--color-inverse-bg)',
        color: 'var(--color-inverse-text)',
        position: 'relative',
        overflow: 'hidden',
        isolation: 'isolate',
      }}
    >
      {/* 网格 + 光斑 */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, var(--color-inverse-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-inverse-border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 30%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 30%, transparent 90%)',
          opacity: 0.4,
          zIndex: -1,
        }}
      />
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 600,
            lineHeight: 1.1,
            marginBottom: 'var(--space-3)',
            color: 'var(--color-inverse-text)',
            letterSpacing: '-0.01em',
          }}
        >
          {t('cta.title')}
        </h2>
        <p style={{ color: 'var(--color-inverse-text-secondary)', fontSize: 16, marginBottom: 'var(--space-6)' }}>
          {t('cta.subtitle')}
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to={consoleHref}>
            <Button variant="primary" size="lg">
              {t('cta.primary')}
              <ArrowRight size={16} style={{ marginLeft: 4 }} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * 内部辅助组件
 * ============================================================ */

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }): JSX.Element {
  return (
    <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--color-accent)',
          marginBottom: 'var(--space-2)',
        }}
      >
        {eyebrow}
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(26px, 3.8vw, 40px)',
          fontWeight: 600,
          lineHeight: 1.15,
          letterSpacing: '-0.015em',
          marginBottom: 'var(--space-3)',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, lineHeight: 1.6 }}>{subtitle}</p>
      )}
    </div>
  );
}

function FeatureChip({ icon, label, desc }: { icon: React.ReactNode; label: string; desc: string }): JSX.Element {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
      <div
        style={{
          width: 40,
          height: 40,
          flexShrink: 0,
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-accent-subtle)',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.45 }}>{desc}</div>
      </div>
    </div>
  );
}

function ProblemCard({
  beforeLabel,
  afterLabel,
  problem,
  solution,
}: {
  beforeLabel: string;
  afterLabel: string;
  problem: string;
  solution: string;
}): JSX.Element {
  return (
    <div
      style={{
        padding: 'var(--space-5)',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
      }}
    >
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          ✗ {beforeLabel}
        </div>
        <div style={{ fontSize: 14, color: 'var(--color-text-primary)', lineHeight: 1.5 }}>{problem}</div>
      </div>
      <div style={{ height: 1, background: 'var(--color-border)' }} />
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-accent)', marginBottom: 'var(--space-1)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          ✓ {afterLabel}
        </div>
        <div
          style={{
            fontSize: 13,
            color: 'var(--color-text-primary)',
            lineHeight: 1.5,
            fontFamily: 'var(--font-mono)',
          }}
        >
          {solution}
        </div>
      </div>
    </div>
  );
}

function FeatureBlock({ children, spanCols }: { children: React.ReactNode; spanCols: number }): JSX.Element {
  return (
    <div
      className={`feature-block feature-block--span-${spanCols}`}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        gridColumn: `span ${spanCols} / span ${spanCols}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
}

function ConcentricRings({ children, small }: { children: React.ReactNode; small?: boolean }): JSX.Element {
  const size = small ? 48 : 96;
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        margin: '0 auto',
        borderRadius: '50%',
        border: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: -8,
          borderRadius: '50%',
          border: '1px solid var(--color-border)',
          opacity: 0.5,
        }}
      />
      {children}
    </div>
  );
}

function SparkChart(): JSX.Element {
  return (
    <svg viewBox="0 0 200 70" style={{ width: '100%', height: 70 }} aria-hidden>
      <defs>
        <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,55 L20,42 L40,48 L60,30 L80,35 L100,18 L120,25 L140,12 L160,20 L180,8 L200,15 L200,70 L0,70 Z"
        fill="url(#spark-grad)"
      />
      <path
        d="M0,55 L20,42 L40,48 L60,30 L80,35 L100,18 L120,25 L140,12 L160,20 L180,8 L200,15"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TerminalMockup(): JSX.Element {
  return (
    <div
      style={{
        background: 'var(--color-inverse-bg)',
        border: '1px solid var(--color-inverse-border)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-3)',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        color: 'var(--color-inverse-text)',
        lineHeight: 1.5,
      }}
    >
      <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'oklch(60% 0.18 30)' }} />
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'oklch(75% 0.15 75)' }} />
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'oklch(70% 0.15 150)' }} />
      </div>
      <div>
        <span style={{ color: 'oklch(70% 0.15 150)' }}>$</span> aam mcp serve
      </div>
      <div style={{ color: 'oklch(72% 0.008 80)' }}>✓ MCP server on :8421</div>
      <div style={{ color: 'oklch(72% 0.008 80)' }}>↻ Claude calling backup()</div>
      <div style={{ color: 'oklch(70% 0.15 150)' }}>✓ 23 assets synced</div>
    </div>
  );
}

function TeamMockup(): JSX.Element {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
      <Avatar name="Y · Tanaka" align="right" />
      <Avatar name="M · Irung" align="left" />
      <Avatar name="B · Ng" align="right" />
    </div>
  );
}

function Avatar({ name, align }: { name: string; align: 'left' | 'right' }): JSX.Element {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexDirection: align === 'right' ? 'row' : 'row-reverse',
        marginInline: align === 'left' ? 'auto 0' : '0 auto',
      }}
    >
      <span
        style={{
          fontSize: 11,
          padding: '2px 8px',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--color-border)',
          background: 'var(--color-surface-raised)',
        }}
      >
        {name}
      </span>
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'var(--color-accent-subtle)',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 600,
          border: '2px solid var(--color-surface)',
        }}
      >
        {name.charAt(0)}
      </div>
    </div>
  );
}

function WorkflowStep({
  step,
  title,
  desc,
  code,
}: {
  step: string;
  title: string;
  desc: string;
  code: string;
}): JSX.Element {
  return (
    <div
      style={{
        padding: 'var(--space-5)',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--color-accent)',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.08em',
          }}
        >
          {step}
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{title}</h3>
      </div>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>{desc}</p>
      <pre
        style={{
          padding: 'var(--space-3)',
          background: 'var(--color-inverse-bg)',
          color: 'var(--color-inverse-text)',
          borderRadius: 'var(--radius-sm)',
          fontFamily: 'var(--font-mono)',
          fontSize: 11.5,
          lineHeight: 1.55,
          margin: 0,
          overflow: 'auto',
          whiteSpace: 'pre-wrap',
        }}
      >
        {code}
      </pre>
    </div>
  );
}

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }): JSX.Element {
  return (
    <details
      open={defaultOpen}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-3) var(--space-4)',
      }}
    >
      <summary
        style={{
          cursor: 'pointer',
          fontWeight: 600,
          fontSize: 15,
          listStyle: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 'var(--space-3)',
        }}
      >
        <span>{q}</span>
        <span style={{ color: 'var(--color-text-tertiary)', fontSize: 16, flexShrink: 0 }}>＋</span>
      </summary>
      <p style={{ marginTop: 'var(--space-3)', fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
        {a}
      </p>
    </details>
  );
}

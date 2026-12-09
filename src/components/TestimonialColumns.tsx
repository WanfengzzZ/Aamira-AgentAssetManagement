/**
 * TestimonialColumns · 纵向无限滚动轮播
 *
 * 设计：
 * - 把 testimonials 数组复制 2 倍 → 用 framer-motion translateY -50% 无缝循环
 * - duration prop 控制速度（不同列不同速度，有错位感）
 * - 父容器加 mask 实现上下淡出
 */

import { motion } from 'framer-motion';
import type { Testimonial } from '../i18n/testimonials';

interface Props {
  testimonials: Testimonial[];
  duration?: number;
  className?: string;
}

export function TestimonialColumns({ testimonials, duration = 28, className }: Props): JSX.Element {
  return (
    <div className={className} style={{ width: 320, flexShrink: 0 }}>
      <motion.div
        animate={{ translateY: '-50%' }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
          paddingBottom: 'var(--space-4)',
        }}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}
          >
            {testimonials.map((tm, i) => (
              <TestimonialCard key={`${dup}-${i}`} tm={tm} />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function TestimonialCard({ tm }: { tm: Testimonial }): JSX.Element {
  return (
    <div
      style={{
        padding: 'var(--space-5)',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        width: '100%',
      }}
    >
      <p
        style={{
          fontSize: 14,
          color: 'var(--color-text-primary)',
          lineHeight: 1.6,
          margin: 0,
          marginBottom: 'var(--space-4)',
        }}
      >
        {tm.text}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <img
          src={tm.image}
          alt={tm.name}
          width={40}
          height={40}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            objectFit: 'cover',
            background: 'var(--color-surface-raised)',
          }}
          loading="lazy"
        />
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3, color: 'var(--color-text-primary)' }}>
            {tm.name}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', lineHeight: 1.3 }}>
            {tm.role}
          </div>
        </div>
      </div>
    </div>
  );
}

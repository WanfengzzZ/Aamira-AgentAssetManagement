/**
 * Spotlight · 跟随鼠标的径向光斑特效（科技感视觉）
 * 用 framer-motion 的 spring 平滑跟踪鼠标位置
 *
 * 与原参考组件区别：
 * - 不依赖 Tailwind，全 CSS 变量
 * - 不需要 parent 必须 relative — 内部自动确保
 * - 默认从 accent 颜色取光，与设计系统统一
 */

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring, useTransform, type SpringOptions } from 'framer-motion';

interface SpotlightProps {
  /** 光斑直径，px。默认 600 */
  size?: number;
  /** 光斑颜色（CSS color/var）。默认 accent */
  color?: string;
  /** 是否仅在 hover 时显示（默认 true）。设为 false 则常亮淡光 */
  hoverOnly?: boolean;
  className?: string;
  springOptions?: SpringOptions;
}

export function Spotlight({
  size = 600,
  color = 'var(--color-accent)',
  hoverOnly = true,
  className,
  springOptions = { bounce: 0, damping: 25, stiffness: 100 },
}: SpotlightProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(!hoverOnly);
  const [parentEl, setParentEl] = useState<HTMLElement | null>(null);

  const mouseX = useSpring(0, springOptions);
  const mouseY = useSpring(0, springOptions);

  const left = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const top = useTransform(mouseY, (y) => `${y - size / 2}px`);

  useEffect(() => {
    if (!containerRef.current) return;
    const parent = containerRef.current.parentElement;
    if (!parent) return;
    // 确保父元素 position: relative + overflow: hidden
    const cs = window.getComputedStyle(parent);
    if (cs.position === 'static') parent.style.position = 'relative';
    if (cs.overflow === 'visible') parent.style.overflow = 'hidden';
    setParentEl(parent);

    // 初始放置到中心，避免首次 hover 前位置闪现
    const rect = parent.getBoundingClientRect();
    mouseX.set(rect.width / 2);
    mouseY.set(rect.height / 2);
  }, [mouseX, mouseY]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!parentEl) return;
      const { left: pl, top: pt } = parentEl.getBoundingClientRect();
      mouseX.set(e.clientX - pl);
      mouseY.set(e.clientY - pt);
    },
    [mouseX, mouseY, parentEl],
  );

  useEffect(() => {
    if (!parentEl) return;
    const onEnter = (): void => setIsHovered(true);
    const onLeave = (): void => setIsHovered(hoverOnly ? false : true);

    parentEl.addEventListener('mousemove', handleMouseMove);
    parentEl.addEventListener('mouseenter', onEnter);
    parentEl.addEventListener('mouseleave', onLeave);
    return () => {
      parentEl.removeEventListener('mousemove', handleMouseMove);
      parentEl.removeEventListener('mouseenter', onEnter);
      parentEl.removeEventListener('mouseleave', onLeave);
    };
  }, [parentEl, handleMouseMove, hoverOnly]);

  return (
    <motion.div
      ref={containerRef}
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        width: size,
        height: size,
        left,
        top,
        opacity: isHovered ? 1 : hoverOnly ? 0 : 0.4,
        transition: 'opacity 200ms ease-out',
        background: `radial-gradient(circle at center, ${color}, transparent 65%)`,
        filter: 'blur(40px)',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}

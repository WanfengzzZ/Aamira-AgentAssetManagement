/**
 * Aamira Logo Mark — 等距投影立方体
 *
 * 三个可见面（顶/左/右）+ 顶面右上角数据节点小点
 * 基色与 token --color-accent 对齐（深森林绿）
 *
 * @prop size         单边 px，默认 28（Header 用），更大场景传 64/128
 * @prop variant      'full' (彩色三面) | 'mono' (单色，使用 currentColor)
 * @prop withDot      是否显示数据节点小点（默认 true，favicon 等极小尺寸建议关）
 *
 * 复用位置：Header / LoginPage / Footer / NotFoundPage / 营销页
 */

interface LogoMarkProps {
  size?: number;
  variant?: 'full' | 'mono';
  withDot?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
}

export function LogoMark({
  size = 28,
  variant = 'full',
  withDot = true,
  className,
  style,
  'aria-label': ariaLabel = 'Aamira',
}: LogoMarkProps): JSX.Element {
  const isMono = variant === 'mono';
  // 单色版本：用 currentColor，内部三层用 opacity 拉开
  const topFill = isMono ? 'currentColor' : '#3aaa6f';
  const leftFill = isMono ? 'currentColor' : '#26794d';
  const rightFill = isMono ? 'currentColor' : '#1d5c3a';
  const topOpacity = isMono ? 1 : undefined;
  const leftOpacity = isMono ? 0.7 : undefined;
  const rightOpacity = isMono ? 0.45 : undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={style}
    >
      {/* 顶面 */}
      <path d="M16 4 L27 10 L16 16 L5 10 Z" fill={topFill} opacity={topOpacity} />
      {/* 左面 */}
      <path d="M5 10 L16 16 L16 28 L5 22 Z" fill={leftFill} opacity={leftOpacity} />
      {/* 右面 */}
      <path d="M27 10 L16 16 L16 28 L27 22 Z" fill={rightFill} opacity={rightOpacity} />
      {/* 顶面边缘高光（仅彩色版有） */}
      {!isMono && (
        <path
          d="M16 4 L27 10 L16 16 L5 10 Z"
          fill="none"
          stroke="#5fc890"
          strokeWidth={0.6}
          strokeLinejoin="round"
          opacity={0.5}
        />
      )}
      {/* 数据节点小白点 */}
      {withDot && (
        <circle
          cx={22}
          cy={9}
          r={1.1}
          fill={isMono ? 'currentColor' : '#ffffff'}
          opacity={0.9}
        />
      )}
    </svg>
  );
}

import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

/**
 * 主题切换按钮（两态：light ↔ dark）
 *
 * 显示策略：图标显示「当前 theme」(light → 太阳, dark → 月亮)
 * 点击后立即切换到另一态。aria-label 描述「点击后将切换到」哪个主题，便于辅助技术理解。
 */
export function ThemeToggle(): JSX.Element {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  const labelTarget = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      title={labelTarget}
      aria-label={labelTarget}
    >
      {isDark ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}

import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider, MarketingHeader, DocsHeader } from './ui';
import HomePage from './pages/HomePage';
import CliPage from './pages/CliPage';
import DocsPage from './pages/DocsPage';
import { TermsPage, PrivacyPage } from './pages/LegalPages';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Aamira 官网（公开静态站）路由。
 * 仅含营销展示内容：首页 / CLI / 文档 / 条款 / 隐私。
 * 登录、控制台、后端 API 全部不在此仓库内。
 */
function HeaderSwitcher(): JSX.Element {
  const { pathname } = useLocation();
  const isDocs = pathname.startsWith('/docs');
  return isDocs ? <DocsHeader /> : <MarketingHeader />;
}

export default function App(): JSX.Element {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <HeaderSwitcher />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cli" element={<CliPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />

            <Route path="/docs" element={<Navigate to="/docs/getting-started" replace />} />
            <Route path="/docs/:slug" element={<DocsPage />} />

            <Route path="/downloads" element={<Navigate to="/cli" replace />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

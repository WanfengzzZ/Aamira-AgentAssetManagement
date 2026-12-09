// Aamira 入口
// 启动顺序：tokens.css → global.css → components.css → React 渲染
// Logo 由 src/ui/LogoMark.tsx 渲染（等距投影立方体 SVG）
import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { I18nProvider } from './i18n';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element #root not found');

createRoot(rootEl).render(
  <StrictMode>
    <I18nProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </I18nProvider>
  </StrictMode>,
);

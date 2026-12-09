/**
 * Toast — 简单全局消息提示
 *
 * 用法:
 *   const { toast } = useToast();
 *   toast.success('Saved');
 *   toast.error('Network error');
 */

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

interface ToastItem {
  id: number;
  variant: 'success' | 'error' | 'info';
  message: string;
}

interface ToastApi {
  success: (msg: string) => void;
  error: (msg: string) => void;
  info: (msg: string) => void;
}

interface ToastContextValue {
  toast: ToastApi;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let _id = 0;

export function ToastProvider({ children }: { children: ReactNode }): JSX.Element {
  const [items, setItems] = useState<ToastItem[]>([]);

  const remove = useCallback((id: number) => {
    setItems((it) => it.filter((x) => x.id !== id));
  }, []);

  const push = useCallback(
    (variant: ToastItem['variant'], message: string) => {
      const id = ++_id;
      setItems((it) => [...it, { id, variant, message }]);
      setTimeout(() => remove(id), 3500);
    },
    [remove],
  );

  const toast: ToastApi = {
    success: (m) => push('success', m),
    error: (m) => push('error', m),
    info: (m) => push('info', m),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="toast-container" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`toast toast--${t.variant}`}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be inside <ToastProvider>');
  return ctx.toast;
}

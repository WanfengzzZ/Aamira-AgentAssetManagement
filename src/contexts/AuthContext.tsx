/**
 * AuthContext stub — 官网为纯静态站，不接入登录态。
 *
 * 保留与私有版 aam-web 相同的导出接口（AamUser / AuthProvider / useAuth），
 * 使 HomePage、MarketingHeader 等共享组件无需改动即可编译。
 * 官网所有 CTA 一律指向 /cli（安装 CLI），不再跳转 /login 或 /workspace。
 */
import { createContext, useContext, type ReactNode } from 'react';

export interface AamUser {
  id: string;
  email: string;
  org_id: string | null;
}

interface AuthContextValue {
  user: AamUser | null;
  isAuthed: boolean;
}

const AuthContext = createContext<AuthContextValue>({ user: null, isAuthed: false });

export function AuthProvider({ children }: { children: ReactNode }): JSX.Element {
  return <AuthContext.Provider value={{ user: null, isAuthed: false }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}

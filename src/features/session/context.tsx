import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from 'react';
export type AccessPhase = 'login' | 'signup' | 'created' | 'passwordReset' | 'onboarding1' | 'onboarding2' | 'onboarding3' | 'app';
type DemoProfile = { name: string; email: string };
const SessionContext = createContext<{ phase: AccessPhase; setPhase: Dispatch<SetStateAction<AccessPhase>>; profile: DemoProfile; setProfile: Dispatch<SetStateAction<DemoProfile>> } | null>(null);
export function DemoSessionProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<AccessPhase>('login');
  const [profile, setProfile] = useState({ name: 'Carlos Martín', email: 'carlos.martin@email.com' });
  return <SessionContext.Provider value={{ phase, setPhase, profile, setProfile }}>{children}</SessionContext.Provider>;
}
export function useDemoSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('Sesión no disponible');
  return context;
}

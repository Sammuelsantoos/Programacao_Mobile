import { useCallback, useEffect, useState } from 'react';
import type { Role } from '../../domain/profiles';
import type { Session } from '../../domain/types';
import { restoreSession, storeSession, validSession } from '../../services/sessionStorage';

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<Role>('medico');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    void restoreSession().then(saved => {
      if (!active) return;
      setSession(saved);
      if (saved) setRole(saved.usuario.perfil);
      setReady(true);
    });
    return () => { active = false; };
  }, []);

  const signIn = useCallback((next: Session) => {
    if (!validSession(next)) throw new Error('O servidor não retornou uma sessão válida.');
    void storeSession(next);
    setRole(next.usuario.perfil);
    setNotice('');
    setSession(next);
  }, []);

  const clearSession = useCallback((expired = false) => {
    void storeSession(null);
    setSession(null);
    setNotice(expired ? 'Sua sessão expirou. Entre novamente para continuar.' : '');
  }, []);

  return { session, ready, role, setRole, notice, signIn, clearSession };
}

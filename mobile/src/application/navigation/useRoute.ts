import { useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { isWorkspaceScreen, publicRoutes, type Route } from './routes';

function readRoute(): Route | undefined {
  if (Platform.OS !== 'web') return undefined;
  const hash = window.location.hash.slice(1) as Route;
  return publicRoutes.includes(hash) || isWorkspaceScreen(hash) ? hash : undefined;
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const sync = () => setRoute(readRoute());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const navigate = useCallback((next: Route, replace = false) => {
    setRoute(next);
    if (Platform.OS === 'web' && readRoute() !== next) {
      if (replace) window.history.replaceState(null, '', `#${next}`);
      else window.location.hash = next;
    }
  }, []);
  return { route, navigate };
}

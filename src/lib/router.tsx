import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Route = { path: string; params: Record<string, string> };

const RouterCtx = createContext<{
  route: Route;
  navigate: (path: string) => void;
}>({ route: { path: '/', params: {} }, navigate: () => {} });

function parse(hash: string): Route {
  const clean = hash.replace(/^#/, '') || '/';
  const [path, query] = clean.split('?');
  const params: Record<string, string> = {};
  if (query) {
    new URLSearchParams(query).forEach((v, k) => (params[k] = v));
  }
  return { path: path || '/', params };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));

  useEffect(() => {
    const onHash = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  return (
    <RouterCtx.Provider value={{ route, navigate }}>
      {children}
    </RouterCtx.Provider>
  );
}

export function useRouter() {
  return useContext(RouterCtx);
}

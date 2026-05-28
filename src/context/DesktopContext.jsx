import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const DesktopContext = createContext(null);

export const DesktopProvider = ({ children }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [intro, setIntro] = useState({
    visible: true,
    minimized: false,
    maximized: false,
  });

  const [explorer, setExplorer] = useState({
    minimized: true,
    maximized: false,
  });

  const [focusedWindow, setFocusedWindow] = useState('intro');

  const focusWindow = useCallback((id) => {
    setFocusedWindow(id);
  }, []);

  useEffect(() => {
    if (pathname === '/welcome') {
      navigate('/', { replace: true });
    }
  }, [pathname, navigate]);

  const goToDesktop = useCallback(() => navigate('/'), [navigate]);

  const closeIntro = useCallback(() => {
    setIntro({ visible: false, minimized: false, maximized: false });
    setExplorer((p) => ({ ...p, minimized: false }));
    navigate('/');
  }, [navigate]);

  const showIntro = useCallback(() => {
    setIntro({ visible: true, minimized: false, maximized: false });
    setFocusedWindow('intro');
    navigate('/');
  }, [navigate]);

  const introActions = useMemo(
    () => ({
      minimize: () => setIntro((p) => ({ ...p, minimized: true, maximized: false })),
      maximize: () => setIntro((p) => ({ ...p, maximized: !p.maximized, minimized: false })),
      restore: () => setIntro((p) => ({ ...p, minimized: false })),
      close: closeIntro,
    }),
    [closeIntro],
  );

  const explorerActions = useMemo(
    () => ({
      minimize: () => setExplorer((p) => ({ ...p, minimized: true, maximized: false })),
      maximize: () => setExplorer((p) => ({ ...p, maximized: !p.maximized, minimized: false })),
      restore: () => {
        setExplorer((p) => ({ ...p, minimized: false }));
        setFocusedWindow('explorer');
      },
      close: () => {
        setExplorer({ minimized: true, maximized: false });
        navigate('/');
      },
    }),
    [navigate],
  );

  const openPath = useCallback(
    (path) => {
      setExplorer((p) => ({ ...p, minimized: false }));
      setFocusedWindow('explorer');
      navigate(path);
    },
    [navigate],
  );

  const value = useMemo(
    () => ({
      intro,
      introActions,
      explorer,
      explorerActions,
      showIntro,
      goToDesktop,
      openPath,
      focusedWindow,
      focusWindow,
      isDesktop: pathname === '/',
      pathname,
    }),
    [intro, introActions, explorer, explorerActions, showIntro, goToDesktop, openPath, focusedWindow, focusWindow, pathname],
  );

  return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
};

export const useDesktop = () => {
  const ctx = useContext(DesktopContext);
  if (!ctx) throw new Error('useDesktop must be used within DesktopProvider');
  return ctx;
};

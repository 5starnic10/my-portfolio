import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DESKTOP_TOPICS } from '../data/desktopTopics';

const DesktopContext = createContext(null);

export const DesktopProvider = ({ children }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Deep links (e.g. /projects) open straight into the explorer; the welcome
  // note stays available behind it.
  const [initialPath] = useState(pathname);
  const startsInFolder = DESKTOP_TOPICS.some((t) => t.path === initialPath);

  const [intro, setIntro] = useState({
    visible: true,
    minimized: startsInFolder,
    maximized: false,
  });

  const [explorer, setExplorer] = useState({
    minimized: !startsInFolder,
    maximized: false,
  });

  const [fileWindow, setFileWindow] = useState({
    open: false,
    title: '',
    minimized: false,
    maximized: false,
    payload: null,
  });

  // Stacking order, last entry is on top.
  const [windowOrder, setWindowOrder] = useState(() => (startsInFolder ? ['intro', 'file', 'explorer'] : ['explorer', 'file', 'intro']));
  const focusedWindow = windowOrder[windowOrder.length - 1];

  const setFocusedWindow = useCallback((id) => {
    setWindowOrder((prev) => (prev[prev.length - 1] === id ? prev : [...prev.filter((w) => w !== id), id]));
  }, []);

  const focusWindow = setFocusedWindow;

  const zIndexFor = useCallback((id) => windowOrder.indexOf(id) + 1, [windowOrder]);

  useEffect(() => {
    if (pathname === '/welcome') {
      navigate('/', { replace: true });
    }
  }, [pathname, navigate]);

  const goToDesktop = useCallback(() => navigate('/'), [navigate]);

  const closeIntro = useCallback(() => {
    setIntro({ visible: false, minimized: false, maximized: false });
    setExplorer((p) => ({ ...p, minimized: false }));
    setFocusedWindow('explorer');
  }, [setFocusedWindow]);

  const showIntro = useCallback(() => {
    setIntro({ visible: true, minimized: false, maximized: false });
    setFocusedWindow('intro');
    navigate('/');
  }, [navigate]);

  const introActions = useMemo(
    () => ({
      minimize: () => setIntro((p) => ({ ...p, minimized: true, maximized: false })),
      maximize: () => setIntro((p) => ({ ...p, maximized: !p.maximized, minimized: false })),
      restore: () => {
        setIntro((p) => ({ ...p, minimized: false }));
        setFocusedWindow('intro');
      },
      close: closeIntro,
    }),
    [closeIntro, setFocusedWindow],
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
    [navigate, setFocusedWindow],
  );

  const openPath = useCallback(
    (path) => {
      setExplorer((p) => ({ ...p, minimized: false }));
      setFocusedWindow('explorer');
      navigate(path);
    },
    [navigate, setFocusedWindow],
  );

  const closeFileWindow = useCallback(() => {
    setFileWindow({ open: false, title: '', minimized: false, maximized: false, payload: null });
  }, []);

  const openFileWindow = useCallback((item) => {
    if (item.type !== 'file' || !item.data) return;
    const kind =
      item.fileType === 'Project file'
        ? 'project'
        : item.fileType === 'Travel photo'
          ? 'travel-photo'
          : item.fileType === 'Hobby file'
            ? 'hobby'
            : 'experience';
    setFileWindow({
      open: true,
      title: item.name,
      minimized: false,
      maximized: false,
      payload: { kind, data: item.data },
    });
    setFocusedWindow('file');
  }, [setFocusedWindow]);

  const fileWindowActions = useMemo(
    () => ({
      minimize: () => setFileWindow((p) => ({ ...p, minimized: true, maximized: false })),
      maximize: () => setFileWindow((p) => ({ ...p, maximized: !p.maximized, minimized: false })),
      restore: () => {
        setFileWindow((p) => ({ ...p, minimized: false }));
        setFocusedWindow('file');
      },
      close: closeFileWindow,
    }),
    [closeFileWindow, setFocusedWindow],
  );

  const isImmersive =
    (intro.visible && !intro.minimized && intro.maximized) ||
    (!explorer.minimized && explorer.maximized) ||
    (fileWindow.open && !fileWindow.minimized && fileWindow.maximized);

  const value = useMemo(
    () => ({
      intro,
      introActions,
      explorer,
      explorerActions,
      fileWindow,
      fileWindowActions,
      openFileWindow,
      showIntro,
      goToDesktop,
      openPath,
      focusedWindow,
      focusWindow,
      zIndexFor,
      isImmersive,
      isDesktop: pathname === '/',
      pathname,
    }),
    [
      intro,
      introActions,
      explorer,
      explorerActions,
      fileWindow,
      fileWindowActions,
      openFileWindow,
      showIntro,
      goToDesktop,
      openPath,
      focusedWindow,
      focusWindow,
      zIndexFor,
      isImmersive,
      pathname,
    ],
  );

  return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
};

export const useDesktop = () => {
  const ctx = useContext(DesktopContext);
  if (!ctx) throw new Error('useDesktop must be used within DesktopProvider');
  return ctx;
};

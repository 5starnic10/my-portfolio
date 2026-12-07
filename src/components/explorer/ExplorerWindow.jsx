import { useCallback, useMemo } from 'react';
import DesktopWindow from '../desktop/DesktopWindow';
import { useDesktop } from '../../context/DesktopContext';
import { getTopicByPath } from '../../data/desktopTopics';
import {
  EXPLORER_MIN_HEIGHT,
  EXPLORER_MIN_WIDTH,
  loadExplorerGeometry,
  saveExplorerGeometry,
} from '../../data/explorerWindowLayout';
import { useWindowFrame } from '../../hooks/useWindowFrame';
import PortfolioExplorer from './PortfolioExplorer';

const ExplorerWindow = ({ boundsRef }) => {
  const { explorer, explorerActions, pathname, zIndexFor, focusedWindow, focusWindow } = useDesktop();

  const title = useMemo(() => {
    const topic = getTopicByPath(pathname);
    return topic ? `File Explorer: ${topic.label}` : 'File Explorer';
  }, [pathname]);

  const loadGeometry = useCallback((bounds) => loadExplorerGeometry(bounds), []);
  const saveGeometry = useCallback((geometry) => saveExplorerGeometry(geometry), []);

  const frame = useWindowFrame({
    boundsRef,
    minimized: explorer.minimized,
    maximized: explorer.maximized,
    minWidth: EXPLORER_MIN_WIDTH,
    minHeight: EXPLORER_MIN_HEIGHT,
    loadGeometry,
    saveGeometry,
  });

  const handleMaximize = () => {
    frame.toggleMaximize();
    explorerActions.maximize();
  };

  if (explorer.minimized) return null;

  const zIndex = zIndexFor('explorer');

  return (
    frame.ready && (
      <DesktopWindow
        title={title}
        geometry={frame.geometry}
        maximized={explorer.maximized}
        zIndex={zIndex}
        active={focusedWindow === 'explorer'}
        onFocus={() => focusWindow('explorer')}
        className="explorer-window"
        onTitlePointerDown={frame.startMove}
        onResizeStart={frame.startResize}
        onMinimize={explorerActions.minimize}
        onMaximize={handleMaximize}
        onClose={explorerActions.close}
      >
        <PortfolioExplorer />
      </DesktopWindow>
    )
  );
};

export default ExplorerWindow;

import { useCallback } from 'react';
import DesktopWindow from './DesktopWindow';
import { INTRO_MIN_HEIGHT, INTRO_MIN_WIDTH, loadIntroGeometry, saveIntroGeometry } from '../../data/introWindowLayout';
import { useWindowFrame } from '../../hooks/useWindowFrame';

const OSWindow = ({
  boundsRef,
  title,
  children,
  onMinimize,
  onMaximize,
  onClose,
  maximized,
  minimized,
  zIndex = 1,
  active = false,
  onFocus,
}) => {
  const loadGeometry = useCallback((bounds) => loadIntroGeometry(bounds), []);
  const saveGeometry = useCallback((geometry) => saveIntroGeometry(geometry), []);

  const frame = useWindowFrame({
    boundsRef,
    minimized,
    maximized,
    minWidth: INTRO_MIN_WIDTH,
    minHeight: INTRO_MIN_HEIGHT,
    loadGeometry,
    saveGeometry,
  });

  const handleMaximize = () => {
    frame.toggleMaximize();
    onMaximize();
  };

  if (minimized) return null;

  return (
    frame.ready && (
      <DesktopWindow
        title={title}
        geometry={frame.geometry}
        maximized={maximized}
        zIndex={zIndex}
        active={active}
        onFocus={onFocus}
        className="os-window"
        onTitlePointerDown={frame.startMove}
        onResizeStart={frame.startResize}
        onMinimize={onMinimize}
        onMaximize={handleMaximize}
        onClose={onClose}
      >
        <div className="os-window__file-surface os-window__file-surface--intro">{children}</div>
      </DesktopWindow>
    )
  );
};

export default OSWindow;

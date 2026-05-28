import { useCallback, useLayoutEffect, useRef } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import {
  FILE_MIN_HEIGHT,
  FILE_MIN_WIDTH,
  geometryForFilePayload,
  geometryFromMeasuredContent,
} from '../../data/fileWindowLayout';
import ExperienceFilePreview from '../explorer/ExperienceFilePreview';
import ProjectFilePreview from '../explorer/ProjectFilePreview';
import DesktopWindow from './DesktopWindow';
import { useWindowFrame } from '../../hooks/useWindowFrame';

const FileDetailWindow = ({ boundsRef }) => {
  const { fileWindow, fileWindowActions, focusedWindow, focusWindow } = useDesktop();
  const bodyRef = useRef(null);

  const loadGeometry = useCallback(
    (bounds) => geometryForFilePayload(bounds, fileWindow.payload),
    [fileWindow.payload],
  );

  const saveGeometry = useCallback(() => {}, []);

  const frame = useWindowFrame({
    boundsRef,
    minimized: fileWindow.minimized,
    maximized: fileWindow.maximized,
    minWidth: FILE_MIN_WIDTH,
    minHeight: FILE_MIN_HEIGHT,
    loadGeometry,
    saveGeometry,
  });

  useLayoutEffect(() => {
    if (!fileWindow.open || fileWindow.minimized || fileWindow.maximized || !frame.ready) return;

    const bounds = frame.readBounds();
    frame.setGeometry(frame.clampGeometry(geometryForFilePayload(bounds, fileWindow.payload), bounds));
  }, [fileWindow.title, fileWindow.open, fileWindow.minimized, fileWindow.maximized, frame.ready, fileWindow.payload]);

  useLayoutEffect(() => {
    if (!fileWindow.open || fileWindow.minimized || fileWindow.maximized || !frame.ready) return;

    const card = bodyRef.current?.querySelector('.explorer-preview-card');
    if (!card) return;

    const bounds = frame.readBounds();
    const next = geometryFromMeasuredContent(bounds, card.scrollWidth, card.scrollHeight);
    frame.setGeometry(frame.clampGeometry(next, bounds));
  }, [fileWindow.title, fileWindow.open, fileWindow.minimized, fileWindow.maximized, frame.ready, fileWindow.payload]);

  const handleMaximize = () => {
    frame.toggleMaximize();
    fileWindowActions.maximize();
  };

  if (!fileWindow.open || fileWindow.minimized) return null;

  const { payload } = fileWindow;
  const zIndex =
    focusedWindow === 'file' ? 3 : focusedWindow === 'intro' ? 2 : focusedWindow === 'explorer' ? 2 : 1;

  return (
    frame.ready && (
      <DesktopWindow
        key={fileWindow.title}
        title={fileWindow.title}
        geometry={frame.geometry}
        maximized={fileWindow.maximized}
        zIndex={zIndex}
        onFocus={() => focusWindow('file')}
        className="file-detail-window"
        onTitlePointerDown={frame.startMove}
        onResizeStart={frame.startResize}
        onMinimize={fileWindowActions.minimize}
        onMaximize={handleMaximize}
        onClose={fileWindowActions.close}
      >
        <div ref={bodyRef} className="file-detail-window__body explorer-scroll">
          {payload?.kind === 'project' ? (
            <ProjectFilePreview project={payload.data} />
          ) : (
            <ExperienceFilePreview data={payload?.data} />
          )}
        </div>
      </DesktopWindow>
    )
  );
};

export default FileDetailWindow;

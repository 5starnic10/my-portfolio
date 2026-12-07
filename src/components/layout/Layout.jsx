import { useEffect, useRef } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import ExplorerWindow from '../explorer/ExplorerWindow';
import DesktopSurface from '../desktop/DesktopSurface';
import IntroPopup from '../desktop/IntroPopup';
import FileDetailWindow from '../desktop/FileDetailWindow';
import DesktopWallpaper from './DesktopWallpaper';
import Taskbar from './Taskbar';

const Layout = () => {
  const { isImmersive } = useDesktop();
  const stageRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div
      className={`desktop-shell min-h-screen w-screen flex flex-col relative overflow-hidden ${isImmersive ? 'desktop-shell--immersive' : ''}`}
    >
      <DesktopWallpaper />

      <div className="desktop-workspace desktop-workspace--home">
        <div ref={stageRef} className="desktop-workspace__stage">
          <DesktopSurface boundsRef={stageRef} />
          <div className="desktop-windows-layer">
            <ExplorerWindow boundsRef={stageRef} />
            <IntroPopup boundsRef={stageRef} />
            <FileDetailWindow boundsRef={stageRef} />
          </div>
        </div>
      </div>

      {!isImmersive && <Taskbar />}
    </div>
  );
};

export default Layout;

import { useDesktop } from '../../context/DesktopContext';
import OSWindow from './OSWindow';
import DesktopHome from './DesktopHome';

const IntroPopup = ({ boundsRef }) => {
  const { intro, introActions, focusedWindow, focusWindow } = useDesktop();
  if (!intro.visible) return null;

  const zIndex = focusedWindow === 'intro' ? 2 : 1;

  return (
    <OSWindow
      boundsRef={boundsRef}
      title="Welcome.txt"
      zIndex={zIndex}
      onFocus={() => focusWindow('intro')}
      onMinimize={introActions.minimize}
      onMaximize={introActions.maximize}
      onClose={introActions.close}
      maximized={intro.maximized}
      minimized={intro.minimized}
    >
      <DesktopHome />
    </OSWindow>
  );
};

export default IntroPopup;

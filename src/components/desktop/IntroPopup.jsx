import { useDesktop } from '../../context/DesktopContext';
import OSWindow from './OSWindow';
import DesktopHome from './DesktopHome';

const IntroPopup = ({ boundsRef }) => {
  const { intro, introActions, zIndexFor, focusedWindow, focusWindow } = useDesktop();
  if (!intro.visible) return null;

  const zIndex = zIndexFor('intro');

  return (
    <OSWindow
      boundsRef={boundsRef}
      title="Welcome.txt"
      zIndex={zIndex}
      active={focusedWindow === 'intro'}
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

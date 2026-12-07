import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaFolder, FaFileAlt } from 'react-icons/fa';
import { useDesktop } from '../../context/DesktopContext';
import { DESKTOP_TOPICS } from '../../data/desktopTopics';

const Taskbar = () => {
  const { showIntro, intro, introActions, explorer, explorerActions, fileWindow, fileWindowActions, focusWindow } =
    useDesktop();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const openExplorer = () => {
    if (explorer.minimized) explorerActions.restore();
    else focusWindow('explorer');
  };

  const openWelcome = () => {
    if (!intro.visible) {
      showIntro();
      return;
    }
    if (intro.minimized) introActions.restore();
    else focusWindow('intro');
  };

  const openFileDetail = () => {
    if (!fileWindow.open) return;
    if (fileWindow.minimized) fileWindowActions.restore();
    else focusWindow('file');
  };

  return (
    <footer className="taskbar">
      <div className="taskbar__start">
        <button type="button" className="taskbar__brand" onClick={showIntro}>
          <span className="taskbar__logo">NT</span>
          <span className="hidden sm:inline">Nicole Tan</span>
        </button>
        <nav className="taskbar__nav">
          <button
            type="button"
            className={`taskbar__tab ${!explorer.minimized ? 'taskbar__tab--active' : ''}`}
            onClick={openExplorer}
          >
            <FaFolder className="sm:hidden" /> File Explorer
          </button>
          <button
            type="button"
            className={`taskbar__tab ${intro.visible && !intro.minimized ? 'taskbar__tab--active' : ''}`}
            onClick={openWelcome}
          >
            <FaFileAlt className="sm:hidden" /> Welcome
          </button>
          {fileWindow.open && (
            <button
              type="button"
              className={`taskbar__tab max-w-[10rem] truncate ${!fileWindow.minimized ? 'taskbar__tab--active' : ''}`}
              onClick={openFileDetail}
              title={fileWindow.title}
            >
              <FaFileAlt className="sm:hidden shrink-0" />{' '}
              <span className="truncate">{fileWindow.title.replace(/\.(project|exp|role|hobby|photo)$/i, '')}</span>
            </button>
          )}
          {DESKTOP_TOPICS.map((t) => (
            <NavLink
              key={t.id}
              to={t.path}
              className={({ isActive }) => `taskbar__tab taskbar__tab--topic ${isActive && !explorer.minimized ? 'taskbar__tab--active' : ''}`}
              onClick={() => {
                explorerActions.restore();
              }}
            >
              {t.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="taskbar__tray">
        <NavLink to="/quick" className="taskbar__quick">
          Quick view
        </NavLink>
        <a href="mailto:nicole22tan22@gmail.com" className="taskbar__tray-icon hidden md:inline" aria-label="Email">
          <FaEnvelope />
        </a>
        <a href="https://linkedin.com/in/nicoletan22/" className="taskbar__tray-icon hidden md:inline" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://github.com/5starnic10" className="taskbar__tray-icon hidden md:inline" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <time className="taskbar__clock" dateTime={now.toISOString()}>{time}</time>
      </div>
    </footer>
  );
};

export default Taskbar;

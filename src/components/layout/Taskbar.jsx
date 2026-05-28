import { NavLink } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaFolder } from 'react-icons/fa';
import { useDesktop } from '../../context/DesktopContext';
import { DESKTOP_TOPICS } from '../../data/desktopTopics';

const Taskbar = () => {
  const { showIntro, explorer, explorerActions } = useDesktop();
  const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const openExplorer = () => {
    if (explorer.minimized) explorerActions.restore();
  };

  return (
    <footer className="taskbar">
      <div className="taskbar__start">
        <button type="button" className="taskbar__brand" onClick={showIntro}>
          <span className="taskbar__logo">NT</span>
          <span className="hidden sm:inline font-display font-semibold text-game-cream">Nicole Tan</span>
        </button>
        <nav className="taskbar__nav">
          <button
            type="button"
            className={`taskbar__tab ${!explorer.minimized ? 'taskbar__tab--active' : ''}`}
            onClick={openExplorer}
          >
            <FaFolder className="sm:hidden" /> File Explorer
          </button>
          {DESKTOP_TOPICS.map((t) => (
            <NavLink
              key={t.id}
              to={t.path}
              className={({ isActive }) => `taskbar__tab ${isActive ? 'taskbar__tab--active' : ''}`}
              onClick={openExplorer}
            >
              {t.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="taskbar__tray">
        <a href="mailto:nicole22tan22@gmail.com" className="taskbar__tray-icon hidden md:inline" aria-label="Email">
          <FaEnvelope />
        </a>
        <a href="https://linkedin.com/in/nicoletan22/" className="taskbar__tray-icon hidden md:inline" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://github.com/5starnic10" className="taskbar__tray-icon hidden md:inline" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <time className="taskbar__clock">{time}</time>
      </div>
    </footer>
  );
};

export default Taskbar;

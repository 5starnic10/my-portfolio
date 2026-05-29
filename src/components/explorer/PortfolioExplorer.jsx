import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaArrowLeft, FaChevronRight, FaDesktop, FaFolder, FaSearch, FaUser, FaBriefcase, FaPalette, FaEnvelope } from 'react-icons/fa';
import FolderIcon from '../ui/FolderIcon';
import { ExplorerSearchProvider } from '../../context/ExplorerSearchContext';
import { useDesktop } from '../../context/DesktopContext';
import { DESKTOP_TOPICS, getTopicByPath } from '../../data/desktopTopics';
import { matchesSearch } from '../../utils/explorerSearch';
import DesktopFolderList from './DesktopFolderList';
import About from '../sections/About';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import Contact from '../sections/Contact';
import Hobbies from '../sections/Hobbies';

const SIDEBAR = [
  { path: '/', label: 'Desktop', icon: FaDesktop },
  { path: '/about', label: 'About Me', icon: FaUser },
  { path: '/projects', label: 'Projects', icon: FaFolder },
  { path: '/experience', label: 'Experience', icon: FaBriefcase },
  { path: '/hobbies', label: 'Hobbies', icon: FaPalette },
  { path: '/contact', label: 'Contact', icon: FaEnvelope },
];

const CONTENT = {
  '/about': About,
  '/projects': Projects,
  '/experience': Experience,
  '/hobbies': Hobbies,
  '/contact': Contact,
};

const PortfolioExplorer = () => {
  const { pathname } = useLocation();
  const { goToDesktop, openPath, isDesktop } = useDesktop();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSearchQuery('');
  }, [pathname]);

  const topic = getTopicByPath(pathname);
  const Content = CONTENT[pathname];

  const filterNav = (label) => matchesSearch(searchQuery, label);

  const breadcrumbs = useMemo(() => {
    const crumbs = [{ label: 'Desktop', path: '/' }];
    if (topic) crumbs.push({ label: topic.label, path: topic.path });
    return crumbs;
  }, [topic]);

  return (
    <div className="win-explorer">
      <div className="win-explorer__chrome">
        <div className="win-explorer__nav">
          <button type="button" className="win-explorer__nav-btn" onClick={goToDesktop} disabled={isDesktop} aria-label="Back">
            <FaArrowLeft />
          </button>
          <nav className="win-explorer__address">
            {breadcrumbs.map((c, i) => (
              <span key={c.path} className="inline-flex items-center">
                {i > 0 && <FaChevronRight className="win-explorer__address-sep" />}
                <button
                  type="button"
                  className={`win-explorer__address-crumb ${i === breadcrumbs.length - 1 ? 'win-explorer__address-crumb--current' : ''}`}
                  onClick={() => openPath(c.path)}
                >
                  {c.label}
                </button>
              </span>
            ))}
          </nav>
          <div className="win-explorer__search">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isDesktop ? 'Search Desktop' : `Search ${topic?.label ?? 'this folder'}`}
              aria-label={isDesktop ? 'Search Desktop folders' : `Search ${topic?.label ?? 'folder'}`}
            />
            <FaSearch className="win-explorer__search-icon" />
          </div>
        </div>
        <div className="win-explorer__ribbon">
          <span className="win-explorer__ribbon-pill">Organize</span>
          <span className="win-explorer__ribbon-pill win-explorer__ribbon-pill--muted">New</span>
          <span className="win-explorer__ribbon-pill">Open</span>
          <span className="win-explorer__ribbon-pill">Select</span>
        </div>
      </div>

      <ExplorerSearchProvider query={searchQuery}>
        <div className="win-explorer__body">
          <aside className="win-explorer__sidebar">
            <p className="win-explorer__sidebar-label">Quick access</p>
            {SIDEBAR.filter(({ label }) => filterNav(label)).map(({ path, label, icon: Icon }) => (
              <button
                key={path}
                type="button"
                className={`win-explorer__sidebar-link ${pathname === path || (path === '/' && isDesktop) ? 'win-explorer__sidebar-link--active' : ''}`}
                onClick={() => openPath(path)}
              >
                <Icon className="shrink-0 opacity-70" />
                <span className="win-explorer__sidebar-text">{label}</span>
              </button>
            ))}
            <p className="win-explorer__sidebar-label mt-3">Folders</p>
            {DESKTOP_TOPICS.filter((t) => filterNav(t.label)).map((t) => (
              <button
                key={t.id}
                type="button"
                className={`win-explorer__sidebar-link win-explorer__sidebar-link--nested ${pathname === t.path ? 'win-explorer__sidebar-link--active' : ''}`}
                onClick={() => openPath(t.path)}
              >
                <FolderIcon className="win-explorer__folder-icon" />
                <span className="win-explorer__sidebar-text">{t.label}</span>
              </button>
            ))}
          </aside>

          <main className="win-explorer__main">
            {isDesktop ? (
              <div className="win-explorer__folder-content win-explorer__folder-content--fill">
                <DesktopFolderList />
              </div>
            ) : Content ? (
              <div className="win-explorer__folder-content">
                <Content />
              </div>
            ) : (
              <p className="p-8 text-game-ink/50">Folder not found.</p>
            )}
          </main>
        </div>
      </ExplorerSearchProvider>
    </div>
  );
};

export default PortfolioExplorer;

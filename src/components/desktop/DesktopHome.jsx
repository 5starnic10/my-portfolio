import { FaLinkedin, FaEnvelope, FaDownload, FaGithub, FaFolderOpen, FaUser } from 'react-icons/fa';
import { useDesktop } from '../../context/DesktopContext';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';

const WELCOME_TEXT = [
  'Welcome to My Portfolio',
  'Nicole Tan',
  'Software Engineer',
  'UI/UX Designer',
  'digital experiences',
  'file explorer',
  'Email',
  'LinkedIn',
  'Resume',
];

const DesktopHome = () => {
  const { query, hasQuery } = useExplorerSearch();
  const { openPath } = useDesktop();

  if (hasQuery && !matchesSearch(query, ...WELCOME_TEXT)) {
    return (
      <div className="intro-welcome p-8">
        <SearchEmpty query={query} label="welcome content" />
      </div>
    );
  }

  return (
    <div className="intro-welcome">
      <div className="intro-welcome__layout">
        <figure className="intro-welcome__polaroid">
          <img src="/Headshot.jpg" alt="Nicole Tan" className="intro-welcome__photo" width="192" height="192" />
          <figcaption className="intro-welcome__caption">hi, i'm nicole ✿</figcaption>
        </figure>
        <div className="intro-welcome__note">
          <p className="intro-welcome__eyebrow">Welcome to my portfolio ✿</p>
          <h1 className="intro-welcome__title">Nicole Tan</h1>
          <p className="intro-welcome__subtitle">Software Engineer · UI/UX Designer</p>
          <div className="intro-welcome__body">
            <p>
              I build playful, polished digital experiences where code and design meet, with thoughtful details and a soft, colorful touch.
            </p>
          </div>
          <div className="intro-welcome__cta">
            <button type="button" className="intro-welcome__primary" onClick={() => openPath('/projects')}>
              <FaFolderOpen aria-hidden /> See my projects
            </button>
            <button type="button" className="intro-welcome__secondary" onClick={() => openPath('/about')}>
              <FaUser aria-hidden /> About me
            </button>
          </div>
          <div className="intro-welcome__links">
            <a href="mailto:nicole22tan22@gmail.com" className="intro-welcome__link">
              <FaEnvelope /> Email
            </a>
            <a href="https://linkedin.com/in/nicoletan22/" className="intro-welcome__link" target="_blank" rel="noopener noreferrer">
              <FaLinkedin /> LinkedIn
            </a>
            <a href="https://github.com/5starnic10" className="intro-welcome__link" target="_blank" rel="noopener noreferrer">
              <FaGithub /> GitHub
            </a>
            <a href="/Nicole_Tan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="intro-welcome__link">
              <FaDownload /> Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesktopHome;

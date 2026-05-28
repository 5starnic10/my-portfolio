import { FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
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
          <img src="/Headshot.jpg" alt="Nicole Tan" className="intro-welcome__photo" />
          <figcaption className="intro-welcome__caption">hi, i'm nicole ✿</figcaption>
        </figure>
        <div className="intro-welcome__note">
          <div className="intro-welcome__headline-wrap">
            <h1 className="intro-welcome__headline">Welcome to My Portfolio!</h1>
          </div>
          <h2 className="intro-welcome__title">Nicole Tan</h2>
          <p className="intro-welcome__subtitle">Software Engineer · UI/UX Designer</p>
          <div className="intro-welcome__body">
            <p>
              I build playful, polished digital experiences where code and design meet, with thoughtful details and a soft, colorful touch.
            </p>
            <p>Close this window to explore the desktop, or open File Explorer to view my work.</p>
          </div>
          <div className="intro-welcome__links">
            <a href="mailto:nicole22tan22@gmail.com" className="intro-welcome__link">
              <FaEnvelope /> Email
            </a>
            <a href="https://linkedin.com/in/nicoletan22/" className="intro-welcome__link" target="_blank" rel="noopener noreferrer">
              <FaLinkedin /> LinkedIn
            </a>
            <a href="/Nicole_Tan_Resume.pdf" download className="intro-welcome__link">
              <FaDownload /> Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesktopHome;

import { FaLinkedin, FaEnvelope, FaDownload, FaGithub, FaFolderOpen, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useDesktop } from '../../context/DesktopContext';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';

const WELCOME_TEXT = [
  'Nicole Tan',
  'NC State',
  'Software engineer',
  'designer',
  'Wells Fargo',
  'Women in Computer Science',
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
          <figcaption className="intro-welcome__caption">hi, i&apos;m nicole</figcaption>
        </figure>
        <div className="intro-welcome__note">
          <p className="intro-welcome__eyebrow">NC State Computer Science · Class of 2027</p>
          <h1 className="intro-welcome__title">Nicole Tan</h1>
          <p className="intro-welcome__subtitle">Software engineer, part-time designer</p>
          <div className="intro-welcome__body">
            <p>
              This past summer I interned at Wells Fargo, building compliance tooling in Java, Spring Boot and Angular. The
              summer before, I was fuzzing the Clang/LLVM compiler for memory bugs.
            </p>
            <p>
              I also run Women in Computer Science at NC State and TA intro Java. Most of my hackathon projects
              started as Figma prototypes, so the Projects folder has those too.
            </p>
          </div>
          <div className="intro-welcome__cta">
            <button type="button" className="intro-welcome__primary" onClick={() => openPath('/projects')}>
              <FaFolderOpen aria-hidden /> See my projects
            </button>
            <button type="button" className="intro-welcome__secondary" onClick={() => openPath('/about')}>
              <FaUser aria-hidden /> About me
            </button>
            <Link to="/quick" className="intro-welcome__secondary">
              Skimming? Quick view
            </Link>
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

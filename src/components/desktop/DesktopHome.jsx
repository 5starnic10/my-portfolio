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
          <h1 className="intro-welcome__title">Nicole Tan</h1>
          <p className="intro-welcome__subtitle">CS at NC State, graduating May 2027</p>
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
          <p className="intro-welcome__links">
            Have a look around: start with{' '}
            <button type="button" className="intro-welcome__textlink" onClick={() => openPath('/projects')}>
              my projects
            </button>
            , or skip to the <Link to="/quick">one-page version</Link>. <a href="/Nicole_Tan_Resume.pdf">Resume</a>
            {' · '}
            <a href="mailto:nicole22tan22@gmail.com">nicole22tan22@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DesktopHome;

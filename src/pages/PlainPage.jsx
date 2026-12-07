import { useEffect } from 'react';
import { Link } from 'react-router-dom';

/** Shared shell for the plain, scrollable pages (Quick view, case studies). */
const PlainPage = ({ title, children }) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <div className="plain">
      <header className="plain__bar">
        <Link to="/quick" className="plain__brand">
          Nicole Tan
        </Link>
        <nav className="plain__nav">
          <Link to="/quick" className="hidden sm:inline">
            Quick view
          </Link>
          <a href="/Nicole_Tan_Resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <Link to="/">Desktop version</Link>
        </nav>
      </header>
      <main className="plain__main">{children}</main>
      <footer className="plain__footer">
        <a href="mailto:nicole22tan22@gmail.com">nicole22tan22@gmail.com</a>
        <a href="https://linkedin.com/in/nicoletan22/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/5starnic10" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  );
};

export default PlainPage;

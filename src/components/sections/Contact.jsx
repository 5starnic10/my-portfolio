import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';

const CONTACT_TEXT = ['Contact', 'Say hi', 'Name', 'Email', 'Message', 'Send', 'nicole22tan22@gmail.com', 'LinkedIn'];

const Contact = () => {
  const { query, hasQuery } = useExplorerSearch();

  if (hasQuery && !matchesSearch(query, ...CONTACT_TEXT)) {
    return (
      <div className="explorer-folder-page explorer-folder-page--contact">
        <SearchEmpty query={query} label="contact info" />
      </div>
    );
  }

  return (
    <div className="explorer-folder-page explorer-folder-page--contact">
      <div className="explorer-contact-card">
        <div className="explorer-contact__header">
          <h2 className="explorer-contact__title">Say hi</h2>
          <p className="explorer-contact__intro">
            Email me at <a href="mailto:nicole22tan22@gmail.com">nicole22tan22@gmail.com</a>, find me on{' '}
            <a href="https://linkedin.com/in/nicoletan22/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            , or leave a note here and I&apos;ll get back to you.
          </p>
        </div>
        <form action="https://formspree.io/f/xyzpwzzj" method="POST" className="explorer-contact__form">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required autoComplete="name" className="game-input" />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required autoComplete="email" className="game-input" />
            </div>
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required rows={5} className="game-input" />
          </div>
          <button type="submit" className="game-btn">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

import { FaPaperPlane } from 'react-icons/fa';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';

const CONTACT_TEXT = [
  'Get In Touch',
  "I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you.",
  'Name',
  'Email',
  'Message',
  'Send Message',
  'nicole22tan22@gmail.com',
];

const Contact = () => {
  const { query, hasQuery } = useExplorerSearch();

  if (hasQuery && !matchesSearch(query, ...CONTACT_TEXT)) {
    return (
      <div className="explorer-folder-page explorer-folder-page--contact">
        <div className="page-panel explorer-contact-card p-6">
          <SearchEmpty query={query} label="contact info" />
        </div>
      </div>
    );
  }

  return (
    <div className="explorer-folder-page explorer-folder-page--contact">
      <div className="page-panel explorer-contact-card">
        <div className="explorer-contact__header">
          <div className="explorer-contact__icon-wrap">
            <FaPaperPlane className="explorer-contact__icon" aria-hidden />
          </div>
          <h2 className="explorer-contact__title">Get In Touch</h2>
          <p className="explorer-contact__intro">
            I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi,
            I&apos;ll try my best to get back to you.
          </p>
        </div>
        <form action="https://formspree.io/f/xyzpwzzj" method="POST" className="explorer-contact__form">
          <div>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required className="game-input" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required className="game-input" />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required rows={3} className="game-input" />
          </div>
          <button type="submit" className="game-btn w-full">
            <FaPaperPlane className="mr-1.5 inline" aria-hidden /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

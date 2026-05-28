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
      <div className="explorer-folder-page">
        <div className="page-panel explorer-folder-page__card p-8">
          <SearchEmpty query={query} label="contact info" />
        </div>
      </div>
    );
  }

  return (
  <div className="explorer-folder-page">
    <div className="page-panel explorer-folder-page__card">
    <div className="text-center mb-6">
      <div className="inline-flex rounded-full border-4 border-game-ink bg-gradient-to-r from-game-pink via-game-lilac to-game-blue p-4 mb-3">
        <FaPaperPlane className="text-3xl text-game-ink" />
      </div>
      <h2 className="heading mb-2">Get In Touch</h2>
      <p className="text-game-ink/75">
        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll
        try my best to get back to you.
      </p>
    </div>
    <form action="https://formspree.io/f/xyzpwzzj" method="POST" className="space-y-4">
      <div>
        <label htmlFor="name" className="block mb-1 text-game-ink/85">
          Name
        </label>
        <input type="text" id="name" name="name" required className="game-input" />
      </div>
      <div>
        <label htmlFor="email" className="block mb-1 text-game-ink/85">
          Email
        </label>
        <input type="email" id="email" name="email" required className="game-input" />
      </div>
      <div>
        <label htmlFor="message" className="block mb-1 text-game-ink/85">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className="game-input" />
      </div>
      <button type="submit" className="game-btn w-full">
        <FaPaperPlane className="mr-2 inline" /> Send Message
      </button>
    </form>
    </div>
  </div>
  );
};

export default Contact;

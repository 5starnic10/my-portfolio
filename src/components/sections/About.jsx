import { useMemo } from 'react';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';
import { SKILL_GROUPS } from '../../data/skillsData';



const ABOUT_COPY = [
  "I'm Nicole, a computer science student at NC State (B.S. expected May 2027) with minors in Business Administration and Graphic Communications. Most of what I build is full-stack: Java and Spring Boot on the backend, React on the front, and the tests and CI pipelines around them.",
  "Outside of class I'm president of Women in Computer Science, a teaching assistant for intro Java, and a designer for the Agromeck yearbook. The Hobbies folder has the rest: art, Legos, word games and travel photos.",
];

const About = () => {
  const { query, hasQuery } = useExplorerSearch();

  const groups = useMemo(
    () =>
      SKILL_GROUPS.map((g) => ({
        ...g,
        items: hasQuery ? g.items.filter((skill) => matchesSearch(query, skill, g.label)) : g.items,
      })).filter((g) => g.items.length > 0),
    [query, hasQuery],
  );

  const showBio = !hasQuery || matchesSearch(query, 'About Me', 'Nicole', 'NC State', ...ABOUT_COPY);

  if (!showBio && groups.length === 0) {
    return (
      <div className="explorer-folder-page">
        <SearchEmpty query={query} label="content" />
      </div>
    );
  }

  return (
    <div className="about-page">
      {showBio && (
        <section className="about-page__bio">
          <h2 className="about-page__heading">About me</h2>
          {ABOUT_COPY.map((para) => (
            <p key={para.slice(0, 20)}>{para}</p>
          ))}
          <a href="/Nicole_Tan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="about-page__resume">
            Resume (PDF)
          </a>
        </section>
      )}
      {groups.length > 0 && (
        <section className="about-page__skills" aria-label="Skills">
          <h3 className="about-page__subheading">What I work with</h3>
          {groups.map((g) => (
            <p key={g.label}>
              <strong>{g.label}:</strong> {g.items.join(', ')}
            </p>
          ))}
        </section>
      )}
    </div>
  );
};

export default About;

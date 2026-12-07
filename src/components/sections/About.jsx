import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';
import { projects } from '../../data/projectsData';

const SKILL_GROUPS = [
  { label: 'Languages', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'Bash', 'Swift'] },
  { label: 'Frameworks', items: ['Spring Boot', 'React', 'Angular', 'React Native', 'Node.js', 'REST APIs', 'JWT'] },
  {
    label: 'Testing & DevOps',
    items: ['JUnit', 'Jest', 'React Testing Library', 'GitHub Actions', 'Jenkins', 'Docker', 'Ansible', 'Git', 'MySQL', 'Linux'],
  },
  { label: 'Design', items: ['Figma', 'Illustrator', 'Photoshop'] },
];

const USED_IN_PROJECTS = new Set(projects.flatMap((p) => p.technologies));

const ABOUT_COPY = [
  "I'm Nicole, a computer science student at NC State (B.S. expected May 2027) with minors in Business Administration and Graphic Communications. Most of what I build is full-stack: Java and Spring Boot on the backend, React on the front, and the tests and CI pipelines around them.",
  "Outside of class I'm president of Women in Computer Science, a teaching assistant for intro Java, and a designer for the Agromeck yearbook. The Hobbies folder has the rest: art, Legos, word games and travel photos.",
];

const About = () => {
  const navigate = useNavigate();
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
          {groups.map((g) => (
            <div key={g.label} className="about-page__group">
              <h3 className="about-page__group-label">{g.label}</h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((skill) =>
                  USED_IN_PROJECTS.has(skill) ? (
                    <button
                      key={skill}
                      type="button"
                      className="skill-badge skill-badge--link"
                      onClick={() => navigate('/projects')}
                      title="Used in a project, click to see Projects"
                    >
                      {skill}
                    </button>
                  ) : (
                    <span key={skill} className="skill-badge">
                      {skill}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}
          <p className="about-page__hint">Underlined skills are used in a project. Click one to open Projects.</p>
        </section>
      )}
    </div>
  );
};

export default About;

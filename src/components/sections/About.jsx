import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import SearchEmpty from '../ui/SearchEmpty';
import { matchesSearch } from '../../utils/explorerSearch';

const skills = [
  'Java', 'Python', 'C', 'JavaScript', 'SQL', 'R', 'HTML/CSS', 'Bash', 'Kotlin',
  'React', 'Firebase', 'JUnit', 'Jenkins', 'Docker', 'GitHub', 'Figma', 'Android Studio', 'VS Code', 'Eclipse', 'IntelliJ', 'Linux', 'Windows',
];

const skillToProject = {
  'React Native': 'fafsa',
  Streamlit: 'fafsa',
  Firebase: 'fafsa',
  Swift: 'ecoquest',
  MapKit: 'ecoquest',
  Figma: 'ecoquest',
  Java: 'secure',
};

const skillStyles = {
  Java: 'skill-pink', Python: 'skill-blue', C: 'skill-purple', JavaScript: 'skill-mix',
  SQL: 'skill-blue', R: 'skill-purple', 'HTML/CSS': 'skill-pink', Bash: 'skill-mix',
  Kotlin: 'skill-pink', React: 'skill-blue', Firebase: 'skill-pink', JUnit: 'skill-purple',
  Jenkins: 'skill-mix', Docker: 'skill-blue', GitHub: 'skill-mix', Figma: 'skill-pink',
  'Android Studio': 'skill-purple', 'VS Code': 'skill-blue', Eclipse: 'skill-mix',
  IntelliJ: 'skill-pink', Linux: 'skill-purple', Windows: 'skill-blue',
};

const ABOUT_COPY = [
  "I'm Nicole, a computer science student at NC State University who loves building engaging digital experiences. I like blending code and design, whether I'm crafting interactive apps, shaping intuitive interfaces, or finding new ways to merge tech and creativity.",
  "When I'm not coding, you'll find me designing, competing in hackathons, or sharing my love for computer science with others.",
  'Painting, puzzles, word games, and thrifting.',
];

const About = () => {
  const navigate = useNavigate();
  const { query, hasQuery } = useExplorerSearch();

  const filteredSkills = useMemo(
    () => (hasQuery ? skills.filter((skill) => matchesSearch(query, skill)) : skills),
    [query, hasQuery],
  );

  const showBio = useMemo(
    () => !hasQuery || matchesSearch(query, 'About Me', 'Nicole', 'NC State', ...ABOUT_COPY),
    [query, hasQuery],
  );

  const showHobbies = useMemo(() => !hasQuery || matchesSearch(query, 'Off the clock', ABOUT_COPY[2]), [query, hasQuery]);

  const hasVisibleContent = showBio || filteredSkills.length > 0;

  return (
    <div className="explorer-folder-page">
      <div className="page-panel explorer-folder-page__card">
      {!hasVisibleContent ? (
        <SearchEmpty query={query} label="content" />
      ) : (
      <div className="flex flex-col lg:flex-row gap-8">
        {showBio && (
        <div className="flex-1 space-y-4">
          <h2 className="heading">About Me</h2>
          <p className="text-lg text-game-ink/80 leading-relaxed">
            {ABOUT_COPY[0]}
          </p>
          <p className="text-lg text-game-ink/80 leading-relaxed">
            {ABOUT_COPY[1]}
          </p>
          {showHobbies && (
          <div className="rounded-2xl border-2 border-dashed border-game-purple/30 bg-game-lilac/15 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-game-purple mb-1">Off the clock</p>
            <p className="text-game-ink/80">{ABOUT_COPY[2]}</p>
          </div>
          )}
        </div>
        )}
        {(filteredSkills.length > 0 || !hasQuery) && (
        <div className="flex-1">
          <h3 className="subheading mb-2">Skills</h3>
          <p className="text-sm text-game-ink/60 mb-3">Highlighted skills open Projects.</p>
          {filteredSkills.length === 0 && hasQuery ? (
            <SearchEmpty query={query} label="skills" />
          ) : (
          <div className="flex flex-wrap gap-2">
            {filteredSkills.map((skill) => {
              const linked = skillToProject[skill];
              return (
                <span
                  key={skill}
                  className={`skill-badge ${skillStyles[skill] ?? 'skill-mix'} ${linked ? 'cursor-pointer hover:ring-2 hover:ring-game-lilac' : ''}`}
                  onClick={() => linked && navigate('/projects')}
                >
                  {skill}
                </span>
              );
            })}
          </div>
          )}
        </div>
        )}
      </div>
      )}
      </div>
    </div>
  );
};

export default About;

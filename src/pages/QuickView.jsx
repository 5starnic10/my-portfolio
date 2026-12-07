import { Link } from 'react-router-dom';
import PlainPage from './PlainPage';
import { projects } from '../data/projectsData';
import { professional, wicsLeadership, uhpProgram, cscDepartment } from '../data/experienceData';
import { SKILL_GROUPS } from '../data/skillsData';

const WORK_IDS = ['wells-fargo', 'research', 'pwc-extern', 'cs-instructor'];
const work = WORK_IDS.map((id) => professional.find((p) => p.id === id)).filter(Boolean);
const otherWork = professional.filter((p) => !WORK_IDS.includes(p.id));
const leadership = [wicsLeadership, cscDepartment, uhpProgram];

const QuickView = () => (
  <PlainPage title="Nicole Tan · Quick view">
    <section className="qv-intro">
      <img src="/Headshot.jpg" alt="Nicole Tan" className="qv-intro__photo" width="112" height="112" />
      <div>
        <h1 className="qv-intro__name">Nicole Tan</h1>
        <p className="qv-intro__headline">
          Software engineer · B.S. Computer Science, NC State, May 2027
        </p>
        <p className="qv-intro__bio">
          Full-stack developer working mostly in Java, Spring Boot and React. Interned at Wells Fargo on compliance
          tooling, fuzzed Clang/LLVM for memory bugs, and runs Women in Computer Science at NC State.
        </p>
        <p className="qv-intro__links">
          <a href="/Nicole_Tan_Resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume (PDF)
          </a>
          <a href="mailto:nicole22tan22@gmail.com">Email</a>
          <a href="https://linkedin.com/in/nicoletan22/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/5starnic10" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </section>

    <section className="qv-section">
      <h2 className="qv-section__title">Experience</h2>
      {work.map((job) => (
        <article key={job.id} className="qv-item">
          <div className="qv-item__head">
            <h3>
              {job.title}, <span>{job.org}</span>
            </h3>
            <span className="qv-item__date">{job.date}</span>
          </div>
          <ul>
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </article>
      ))}
      <p className="qv-more">
        Also: {otherWork.map((j) => `${j.title}, ${j.org}`).join(' · ')}
      </p>
    </section>

    <section className="qv-section">
      <h2 className="qv-section__title">Projects</h2>
      {projects.map((p) => (
        <article key={p.id} className="qv-item">
          <div className="qv-item__head">
            <h3>{p.title}</h3>
            <span className="qv-item__date">{p.date}</span>
          </div>
          {p.context && <p className="qv-item__context">{p.context}</p>}
          <p>{p.description}</p>
          <p className="qv-item__stack">{p.technologies.join(' · ')}</p>
          {(p.caseStudy || p.github || p.figma) && (
            <p className="qv-item__links">
              {p.caseStudy && <Link to={p.caseStudy}>Read the case study →</Link>}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              )}
              {p.figma && (
                <a href={p.figma} target="_blank" rel="noopener noreferrer">
                  Figma prototype
                </a>
              )}
            </p>
          )}
        </article>
      ))}
    </section>

    <section className="qv-section">
      <h2 className="qv-section__title">Leadership & teaching</h2>
      {leadership.map((org) => (
        <article key={org.org} className="qv-item qv-item--compact">
          <h3>{org.org}</h3>
          <ul className="qv-roles">
            {org.roles.map((r) => (
              <li key={r.id}>
                <span>{r.title}</span>
                <span className="qv-item__date">{r.date}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>

    <section className="qv-section">
      <h2 className="qv-section__title">Skills</h2>
      <dl className="qv-skills">
        {SKILL_GROUPS.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  </PlainPage>
);

export default QuickView;

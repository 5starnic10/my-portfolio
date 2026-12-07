import { Link } from 'react-router-dom';
import { FaGithub, FaFigma } from 'react-icons/fa';

const ProjectFilePreview = ({ project }) => (
  <div className="explorer-preview-card">
    {project.image && <img src={project.image} alt={project.title} className="explorer-preview-card__image" />}
    <h3 className="explorer-preview-card__title">{project.title}</h3>
    {project.context && <p className="project-preview__context">{project.context} · {project.date}</p>}
    {project.caseStudy && (
      <p className="mb-3">
        <Link to={project.caseStudy} className="project-preview__link project-preview__link--primary">
          Read the case study →
        </Link>
      </p>
    )}
    <p className="explorer-preview-card__text">{project.description}</p>
    {project.bullets?.length > 0 && (
      <ul className="project-preview__bullets">
        {project.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    )}
    <div className="flex flex-wrap gap-1.5 mb-4">
      {project.technologies.map((t) => (
        <span key={t} className="skill-badge">
          {t}
        </span>
      ))}
    </div>
    {(project.github || project.figma) && (
      <div className="flex flex-wrap gap-2">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-preview__link">
            <FaGithub aria-hidden /> Code
          </a>
        )}
        {project.figma && (
          <a href={project.figma} target="_blank" rel="noopener noreferrer" className="project-preview__link">
            <FaFigma aria-hidden /> Figma prototype
          </a>
        )}
      </div>
    )}
  </div>
);

export default ProjectFilePreview;

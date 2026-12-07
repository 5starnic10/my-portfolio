import { Link, useParams } from 'react-router-dom';
import PlainPage from './PlainPage';
import { getCaseStudy } from '../data/caseStudies';

const CaseStudy = () => {
  const { id } = useParams();
  const study = getCaseStudy(id);

  if (!study) {
    return (
      <PlainPage title="Case study not found">
        <p>
          That case study doesn&apos;t exist. <Link to="/quick">Back to the quick view</Link>.
        </p>
      </PlainPage>
    );
  }

  return (
    <PlainPage title={`${study.title} · Case study · Nicole Tan`}>
      <article className="cs">
        <p className="cs__eyebrow">Case study</p>
        <h1 className="cs__title">{study.title}</h1>
        <p className="cs__subtitle">{study.subtitle}</p>

        <dl className="cs__meta">
          {study.meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {study.sections.map((section) => (
          <section key={section.heading} className="cs__section">
            <h2>{section.heading}</h2>
            {section.body?.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            {section.steps && (
              <ol className="cs__steps">
                {section.steps.map(([name, text]) => (
                  <li key={name}>
                    <strong>{name}.</strong> {text}
                  </li>
                ))}
              </ol>
            )}
            {section.decisions && (
              <dl className="cs__decisions">
                {section.decisions.map(([name, text]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {section.bullets && (
              <ul className="cs__bullets">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <p className="cs__note">{study.codeNote}</p>
        <p className="cs__back">
          <Link to="/quick">← All projects</Link>
        </p>
      </article>
    </PlainPage>
  );
};

export default CaseStudy;

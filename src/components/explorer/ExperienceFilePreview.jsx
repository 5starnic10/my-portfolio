const ExperienceFilePreview = ({ data }) => (
  <div className="explorer-preview-card">
    <h3 className="explorer-preview-card__title">{data.title}</h3>
    <p className="font-semibold text-game-ink/80">{data.org}</p>
    <p className="text-sm text-game-ink/55 mb-3">
      {[data.date, data.location].filter(Boolean).join(' · ')}
    </p>
    {data.summary && <p className="explorer-preview-card__text mb-3">{data.summary}</p>}
    <ul className="space-y-2 text-sm text-game-ink/75 mb-3">
      {data.bullets?.map((b, i) => (
        <li key={i} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-game-pink shrink-0" />
          {b}
        </li>
      ))}
    </ul>
    <div className="flex flex-wrap gap-2">
      {data.skills?.map((s) => (
        <span key={s} className="skill-badge skill-mix">
          {s}
        </span>
      ))}
    </div>
  </div>
);

export default ExperienceFilePreview;

import TravelPhotoPreview from './TravelPhotoPreview';

const HobbyFilePreview = ({ data }) => {
  if (data?.image) {
    return <TravelPhotoPreview data={data} />;
  }

  if (data?.intro && !data?.highlights) {
    return (
      <div className="explorer-preview-card">
        <h3 className="explorer-preview-card__title">{data.title}</h3>
        <p className="explorer-preview-card__text">{data.intro}</p>
        {data.hint && <p className="explorer-preview-card__text text-game-ink/60 mt-3">{data.hint}</p>}
      </div>
    );
  }

  return (
    <div className="explorer-preview-card">
      <h3 className="explorer-preview-card__title">{data.title}</h3>
      {data.summary && <p className="explorer-preview-card__text mb-3">{data.summary}</p>}
      <ul className="space-y-2 text-sm text-game-ink/75">
        {data.highlights?.map((line) => (
          <li key={line} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-game-pink shrink-0" />
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HobbyFilePreview;

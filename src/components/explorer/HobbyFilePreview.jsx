import TravelPhotoPreview from './TravelPhotoPreview';

const HobbyFilePreview = ({ data }) => {
  if (data?.image) {
    return <TravelPhotoPreview data={data} />;
  }

  if (data?.intro) {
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
    </div>
  );
};

export default HobbyFilePreview;

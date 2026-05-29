const TravelPhotoPreview = ({ data }) => (
  <div className="explorer-preview-card explorer-preview-card--photo">
    {data.image && (
      <img src={data.image} alt={data.title} className="explorer-preview-card__image" />
    )}
    <h3 className="explorer-preview-card__title">{data.title}</h3>
    {data.blurb && <p className="explorer-preview-card__text">{data.blurb}</p>}
  </div>
);

export default TravelPhotoPreview;

import "./GalleryCard.css";

function GalleryCard({ item }) {
  return (
    <div className="gallery-card">
      <div className="gallery-img-wrapper">
        <img src={item.image} alt={item.title} className="gallery-img" />
        <div className="gallery-info-overlay">
          <span className="gallery-category">{item.category}</span>
          <h4 className="gallery-title">{item.title}</h4>
        </div>
      </div>
    </div>
  );
}

export default GalleryCard;

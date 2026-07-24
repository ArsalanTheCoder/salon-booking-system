import "./ServiceCard.css";

function ServiceCard({ service, onBook }) {
  return (
    <div className="card">
      <div className="card-img-wrapper">
        <img src={service.image} alt={service.name} />
      </div>

      <div className="card-content">
        <span className="card-category">{service.category || "General"}</span>
        <h3>{service.name}</h3>
        <p className="card-description">{service.description || "Premium salon treatment."}</p>
        
        <div className="card-footer">
          <span className="card-duration">🕒 {service.duration}</span>
          <span className="card-price">${service.price}</span>
        </div>
      </div>

      <button onClick={() => onBook(service)}>
        Book Now
      </button>
    </div>
  );
}

export default ServiceCard;
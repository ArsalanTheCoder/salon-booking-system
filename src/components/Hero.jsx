import { Link } from "react-router-dom";
import "./Hero.css";

function Hero({
  tagline = "✨ Premium Beauty & Salon Services",
  title = "Look Good, Feel Great.",
  subtitle = "Discover premium salon services from professional stylists. Book your appointment in seconds and enjoy a relaxing beauty experience with just a few clicks.",
  image = "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=700&q=80",
  primaryBtnText = "Book Appointment",
  primaryBtnLink = "/services",
  secondaryBtnText = "Explore Services",
  secondaryBtnLink = "/services",
  stats = [
    { value: "500+", label: "Happy Customers" },
    { value: "9+", label: "Premium Services" },
    { value: "4.9★", label: "Customer Rating" }
  ]
}) {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-badge">{tagline}</span>

        <h1 className="hero-title">{title}</h1>

        <p className="hero-subtitle">{subtitle}</p>

        <div className="hero-actions">
          <Link to={primaryBtnLink}>
            <button className="btn btn-primary">{primaryBtnText}</button>
          </Link>

          <Link to={secondaryBtnLink}>
            <button className="btn btn-secondary">{secondaryBtnText}</button>
          </Link>
        </div>

        {stats && stats.length > 0 && (
          <div className="hero-metrics">
            {stats.map((stat, i) => (
              <div key={i} className="metric-box">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="hero-image-wrapper">
        <img src={image} alt="Luxe Salon Hero" className="hero-image" />
      </div>
    </section>
  );
}

export default Hero;

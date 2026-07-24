import { useState } from "react";
import team from "../data/team.json";
import gallery from "../data/gallery.json";
import TeamCard from "../components/TeamCard";
import GalleryCard from "../components/GalleryCard";
import { CATEGORIES } from "../utils/constants";
import "./About.css";

function About() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter gallery items by category
  const filteredGallery = gallery.filter((item) => {
    return selectedCategory === "All" || item.category === selectedCategory;
  });

  return (
    <div className="about-page">
      {/* Intro Section */}
      <section className="about-intro-section">
        <div className="about-intro-container">
          <div className="about-intro-content">
            <span className="about-tag">✨ Our Story</span>
            <h1>Crafting Beauty, Nurturing Confidence</h1>
            <p className="highlight-text">
              Established in 2018, Luxe Salon was founded on a simple philosophy: beauty is an art, and wellness is a necessity.
            </p>
            <p>
              We wanted to create a haven where clients could decouple from their hectic schedules and submerge themselves in premium, restorative care. Over the past eight years, we've grown from a boutique studio into a multi-award winning luxury salon and spa, serving over 10,000 delighted clients.
            </p>
            <p>
              We maintain rigorous training programs for our stylists and skincare professionals. By coupling their certified master expertise with organic, high-end care product lines, we ensure you always leave looking and feeling your absolute best.
            </p>
          </div>
          
          <div className="about-intro-image">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"
              alt="Stylists Working"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="about-mission-section">
        <div className="mission-container">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To offer specialized styling and therapeutic spa treatments in an environment that prioritizes safety, client comfort, and natural skin/hair health. We strive to empower our clients with confidence that lasts.
            </p>
          </div>

          <div className="mission-card">
            <div className="card-icon">👁️‍🗨️</div>
            <h3>Our Vision</h3>
            <p>
              To expand as a leading benchmark for clean, eco-conscious luxury grooming and salon styling, fostering a culture of continuous learning, artistic excellence, and sustainable beauty procedures.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="about-team-section">
        <div className="section-header">
          <span className="section-tag">👥 Expert Stylists</span>
          <h2>Meet Our Master Team</h2>
          <p>
            Our stylists, barbers, and skincare therapists are certified specialists passionate about customizing styles to fit your natural beauty.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Work Portfolio Gallery Section */}
      <section className="about-gallery-section">
        <div className="section-header">
          <span className="section-tag">📸 Portfolio</span>
          <h2>Visual Style Gallery</h2>
          <p>
            Browse real results from our men's barber styling, skin therapy, and ladies' beauty transformations.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="gallery-filters">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`gallery-filter-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="about-gallery-grid">
          {filteredGallery.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;

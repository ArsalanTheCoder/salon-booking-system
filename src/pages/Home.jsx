import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import BookingModal from "../components/BookingModal";
import services from "../data/services.json";
import testimonials from "../data/testimonials.json";
import faqs from "../data/faqs.json";
import "./Home.css";

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  // Take top 3 services for featured section
  const featuredServices = services.slice(0, 3);
  // Take top 3 testimonials for preview
  const previewTestimonials = testimonials.slice(0, 3);

  const handleBookService = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <Hero />

      {/* Featured Services Section */}
      <section className="home-section featured-services-section">
        <div className="section-header">
          <span className="section-tag">✨ Recommended</span>
          <h2>Featured Services</h2>
          <p>Explore some of our clients' favorite premium styling and relaxation treatments.</p>
        </div>

        <div className="featured-services-grid">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={handleBookService}
            />
          ))}
        </div>

        <div className="section-footer">
          <Link to="/services" className="view-all-btn">
            View All Services →
          </Link>
        </div>
      </section>

      {/* USP Section */}
      <section className="home-section usp-section">
        <div className="usp-container">
          <div className="usp-image">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"
              alt="Salon Interior"
            />
          </div>
          
          <div className="usp-content">
            <span className="section-tag">💎 Why Choose Us</span>
            <h2>Indulge in a World of Luxury and Expert Care</h2>
            <p>
              At Luxe Salon, we combine master artistry with premium skin and hair care products to deliver unparalleled results. Your satisfaction, comfort, and well-being are at the core of everything we do.
            </p>
            
            <ul className="usp-list">
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>Certified Master Stylists</h4>
                  <p>Our team holds international certifications and stays ahead of beauty trends.</p>
                </div>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>Organic & Premium Products</h4>
                  <p>We use gentle, nourishing formulas safe for your skin, hair, and the environment.</p>
                </div>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>Sanitized & Relaxing Ambiance</h4>
                  <p>Relax in an environment that prioritizes your hygiene and sensory comfort.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials Preview Section */}
      <section className="home-section testimonials-section">
        <div className="section-header">
          <span className="section-tag">💬 Reviews</span>
          <h2>What Our Clients Say</h2>
          <p>Read about the personalized experiences enjoyed by our regular customers.</p>
        </div>

        <div className="testimonials-grid">
          {previewTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="home-section faq-section">
        <div className="section-header">
          <span className="section-tag">❓ FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about our services, booking process, and policies.</p>
        </div>

        <div className="faq-accordion">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`faq-item ${activeFaq === faq.id ? "active" : ""}`}
              onClick={() => toggleFaq(faq.id)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <span className="faq-toggle-icon">{activeFaq === faq.id ? "−" : "+"}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta-section">
        <div className="cta-content">
          <h2>Ready for Your Transformation?</h2>
          <p>Book your premium appointment online in just a few clicks. Your stylist is waiting.</p>
          <Link to="/booking">
            <button className="cta-btn">Book Appointment Now</button>
          </Link>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedService}
      />
    </div>
  );
}

export default Home;
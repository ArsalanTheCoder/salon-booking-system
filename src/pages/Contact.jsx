import ContactForm from "../components/ContactForm";
import { OPENING_HOURS } from "../utils/constants";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <span className="contact-tag">📞 Contact Us</span>
        <h1>Get in Touch</h1>
        <p>
          Have questions, custom service requests, or scheduling inquiries? 
          Drop us a line and our front desk will respond shortly.
        </p>
      </div>

      <div className="contact-container">
        {/* Left Column: Contact details & Map */}
        <div className="contact-details-column">
          <div className="contact-info-cards">
            <div className="info-card">
              <span className="info-icon">📍</span>
              <div className="info-text">
                <h3>Our Location</h3>
                <p>123 Beauty Ave, Ste 400, New York, NY 10001</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">📞</span>
              <div className="info-text">
                <h3>Call Support</h3>
                <p>+1 (555) 019-2834</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">✉️</span>
              <div className="info-text">
                <h3>Email Inquiries</h3>
                <p>appointments@luxesalon.com</p>
              </div>
            </div>
          </div>

          {/* Opening Hours list */}
          <div className="hours-card">
            <h3>🕒 Weekly Hours</h3>
            <ul className="hours-details-list">
              {Object.entries(OPENING_HOURS).map(([days, hours]) => (
                <li key={days}>
                  <strong>{days}:</strong> <span>{hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Google Maps iFrame */}
          <div className="map-wrapper">
            <iframe
              title="Luxe Salon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.428456214571!2d-73.98782928428669!3d40.7513369793282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1627255152912!5m2!1sen!2sus"
              width="100%"
              height="280"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="contact-form-column">
          <h2>Send a Message</h2>
          <p className="form-helper-text">
            Fill in the details below and we will get back to you via email.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

export default Contact;

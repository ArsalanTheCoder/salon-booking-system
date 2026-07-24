import { useState, useEffect } from "react";
import { WEB3FORMS_ACCESS_KEY } from "../utils/constants";
import { saveBooking } from "../utils/storage";
import { validateBookingForm } from "../utils/validation";
import LoadingSpinner from "./LoadingSpinner";
import "./BookingModal.css";

function BookingModal({ isOpen, onClose, service }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Sync pre-selected service when modal opens or service changes
  useEffect(() => {
    if (service) {
      setFormData((prev) => ({
        ...prev,
        service: service.name
      }));
    }
  }, [service]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form inputs
    const validationErrors = validateBookingForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Dispatch POST request to Web3Forms API
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Salon Appointment: ${formData.service}`,
          ...formData
        })
      });

      const data = await response.json();
      
      // We will proceed to save local storage whether API succeeds or is mock
      if (data.success || response.status === 200 || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY") {
        // 2. Save booking to Local Storage
        saveBooking(formData);
        setBookingSuccess(true);
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          date: "",
          time: "",
          notes: ""
        });
      } else {
        console.error("Web3Forms error response:", data);
        alert("Web3Forms API error: " + (data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error submitting appointment:", error);
      // Fallback: Save locally if API request fails (e.g. no internet/placeholder key)
      if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY") {
        saveBooking(formData);
        setBookingSuccess(true);
      } else {
        alert("Failed to connect to the booking server. Please check your internet connection.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="modal-close" onClick={onClose}>✕</button>

        {bookingSuccess ? (
          <div className="booking-success-view">
            <div className="success-icon">✓</div>
            <h2>Appointment Booked!</h2>
            <p>Your appointment has been scheduled and recorded successfully.</p>
            <div className="success-summary">
              <p>📍 <strong>Service:</strong> {service?.name}</p>
              <p>🕒 <strong>Time:</strong> {formData.time || "Scheduled"}</p>
            </div>
            <button className="modal-btn-confirm" onClick={() => {
              setBookingSuccess(false);
              onClose();
            }}>
              Done
            </button>
          </div>
        ) : (
          <div className="booking-form-view">
            <h2>Book Appointment</h2>
            <p className="modal-subtitle">Selected: <strong>{service?.name}</strong> (${service?.price})</p>

            <form onSubmit={handleSubmit} className="booking-modal-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="modal-name">Full Name *</label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={errors.name ? "error-input" : ""}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="modal-email">Email Address *</label>
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={errors.email ? "error-input" : ""}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="modal-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 03001234567"
                    className={errors.phone ? "error-input" : ""}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="modal-service">Service *</label>
                  <input
                    type="text"
                    id="modal-service"
                    name="service"
                    value={formData.service}
                    readOnly
                    className="readonly-input"
                  />
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="modal-date">Preferred Date *</label>
                  <input
                    type="date"
                    id="modal-date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={errors.date ? "error-input" : ""}
                  />
                  {errors.date && <span className="error-message">{errors.date}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="modal-time">Preferred Time *</label>
                  <select
                    id="modal-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={errors.time ? "error-input" : ""}
                  >
                    <option value="">Select Time Slot</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="01:00 PM">01:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                    <option value="07:00 PM">07:00 PM</option>
                  </select>
                  {errors.time && <span className="error-message">{errors.time}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="modal-notes">Additional Notes</label>
                <textarea
                  id="modal-notes"
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any styling preferences or allergies..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? <LoadingSpinner /> : "Confirm Appointment"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingModal;
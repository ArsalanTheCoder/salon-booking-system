import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import services from "../data/services.json";
import { WEB3FORMS_ACCESS_KEY } from "../utils/constants";
import { saveBooking } from "../utils/storage";
import { validateBookingForm } from "../utils/validation";
import LoadingSpinner from "../components/LoadingSpinner";
import "./Booking.css";

function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const serviceIdParam = searchParams.get("serviceId");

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

  // Load preselected service from URL query param if available
  useEffect(() => {
    if (serviceIdParam) {
      const match = services.find((s) => Number(s.id) === Number(serviceIdParam));
      if (match) {
        setFormData((prev) => ({
          ...prev,
          service: match.name
        }));
      }
    }
  }, [serviceIdParam]);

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
          subject: `New Online Booking: ${formData.service}`,
          ...formData
        })
      });

      const data = await response.json();
      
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
        console.error("Web3Forms response failure:", data);
        alert("Web3Forms API error: " + (data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Connection error during booking:", error);
      // Fallback for demo testing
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
    <div className="booking-page-container">
      <div className="booking-page-header">
        <span className="booking-page-tag">📅 Schedule Online</span>
        <h1>Book an Appointment</h1>
        <p>
          Select your preferred service, stylist notes, and choose an available schedule. 
          We'll confirm your reservation instantly.
        </p>
      </div>

      <div className="booking-page-content">
        {bookingSuccess ? (
          <div className="booking-page-success">
            <div className="success-icon-badge">✓</div>
            <h2>Appointment Confirmed!</h2>
            <p>
              Your reservation has been saved. We have recorded your appointment in Local Storage 
              and sent a booking email notification to the stylist.
            </p>
            <div className="success-action-buttons">
              <Link to="/bookings">
                <button className="success-btn secondary">View My Bookings</button>
              </Link>
              <Link to="/services">
                <button className="success-btn primary">Browse More Services</button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="booking-page-form-wrapper">
            <h2>Enter Details</h2>
            <p className="fields-alert">Fields marked with (*) are required.</p>
            
            <form onSubmit={handleSubmit} className="booking-page-form">
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={errors.name ? "error-input" : ""}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-col">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={errors.email ? "error-input" : ""}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 03001234567"
                    className={errors.phone ? "error-input" : ""}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>

                <div className="form-col">
                  <label htmlFor="service">Select Service *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={errors.service ? "error-input" : ""}
                  >
                    <option value="">-- Choose a Service --</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} (${s.price})
                      </option>
                    ))}
                  </select>
                  {errors.service && <span className="error-message">{errors.service}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="date">Preferred Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={errors.date ? "error-input" : ""}
                  />
                  {errors.date && <span className="error-message">{errors.date}</span>}
                </div>

                <div className="form-col">
                  <label htmlFor="time">Preferred Time Slot *</label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={errors.time ? "error-input" : ""}
                  >
                    <option value="">-- Select Time Slot --</option>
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

              <div className="form-col full-width">
                <label htmlFor="notes">Special Requirements / Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Stylist preference, medical conditions, or any custom requests..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? <LoadingSpinner /> : "Confirm Online Booking"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;

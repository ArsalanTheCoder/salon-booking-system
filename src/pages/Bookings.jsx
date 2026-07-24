import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BookingCard from "../components/BookingCard";
import { getBookings, deleteBooking } from "../utils/storage";
import "./Bookings.css";

function Bookings() {
  const [bookingsList, setBookingsList] = useState([]);

  // Fetch bookings on load
  useEffect(() => {
    const data = getBookings();
    setBookingsList(data);
  }, []);

  const handleCancelBooking = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      const updated = deleteBooking(id);
      setBookingsList(updated);
    }
  };

  // Compute stats dynamically
  const totalBookings = bookingsList.length;
  // Simulating "Upcoming" as any bookings scheduled for today or in the future
  const upcomingBookings = bookingsList.filter((b) => {
    if (!b.date) return true;
    const bDate = new Date(b.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return bDate >= today;
  }).length;
  
  const completedBookings = totalBookings - upcomingBookings;

  return (
    <section className="booking-page">
      <div className="booking-header">
        <span className="booking-tag">📅 Your Appointments</span>
        <h1>My Bookings</h1>
        <p>
          Manage your upcoming salon appointments, view stylist suggestions, 
          and keep track of your booked services.
        </p>
      </div>

      {/* Bookings Statistics Bar */}
      <div className="booking-stats">
        <div className="stat-box">
          <h2>{totalBookings}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="stat-box">
          <h2>{upcomingBookings}</h2>
          <p>Upcoming</p>
        </div>

        <div className="stat-box">
          <h2>{completedBookings}</h2>
          <p>Completed</p>
        </div>
      </div>

      {/* Bookings List */}
      {bookingsList.length > 0 ? (
        <div className="booking-list">
          {bookingsList.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={handleCancelBooking}
            />
          ))}
        </div>
      ) : (
        <div className="bookings-empty-state">
          <div className="empty-calendar-icon">📅</div>
          <h3>No Appointments Found</h3>
          <p>You haven't scheduled any appointments yet. Feel free to browse our premium services catalog!</p>
          <Link to="/services">
            <button className="book-now-shortcut-btn">Browse & Book Now</button>
          </Link>
        </div>
      )}
    </section>
  );
}

export default Bookings;
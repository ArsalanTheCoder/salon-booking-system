import "./BookingCard.css";

function BookingCard({ booking, onCancel }) {
  return (
    <div className="booking-card">
      <div className="booking-top">
        <h2>{booking.service}</h2>
        <span className="status">Confirmed</span>
      </div>

      <div className="booking-info">
        <p>
          👤 <strong>Customer:</strong> {booking.name}
        </p>
        <p>
          ✉️ <strong>Email:</strong> {booking.email || "N/A"}
        </p>
        <p>
          📞 <strong>Phone:</strong> {booking.phone || "N/A"}
        </p>
        <p>
          📅 <strong>Date:</strong> {booking.date}
        </p>
        <p>
          🕒 <strong>Time:</strong> {booking.time}
        </p>
        {booking.notes && (
          <p className="notes">
            📝 <strong>Notes:</strong> {booking.notes}
          </p>
        )}
      </div>

      {onCancel && (
        <button className="delete-btn" onClick={() => onCancel(booking.id)}>
          Cancel Booking
        </button>
      )}
    </div>
  );
}

export default BookingCard;
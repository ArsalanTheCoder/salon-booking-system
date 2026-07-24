import { useState, useEffect } from "react";
import { getBookings, deleteBooking } from "../utils/storage";
import "./Admin.css";

function Admin() {
  const [passcode, setPasscode] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [bookingsList, setBookingsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const ADMIN_PASSCODE = "admin123"; // default passcode

  useEffect(() => {
    if (isAuthenticated) {
      const data = getBookings();
      setBookingsList(data);
    }
  }, [isAuthenticated]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      setIsAuthenticated(true);
      setErrorMsg("");
    } else {
      setErrorMsg("Incorrect access code. Please try again.");
    }
  };

  const handleCancelBooking = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking from the database?")) {
      const updated = deleteBooking(id);
      setBookingsList(updated);
    }
  };

  const filteredBookings = bookingsList.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-page-container">
      {!isAuthenticated ? (
        <div className="admin-login-wrapper">
          <div className="admin-login-card">
            <span className="admin-lock-icon">🔒</span>
            <h2>Admin Authorization</h2>
            <p>Please enter your administrative access code to view customer appointments.</p>
            
            <form onSubmit={handleLoginSubmit} className="admin-login-form">
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Enter Passcode (default: admin123)"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className={errorMsg ? "error-input" : ""}
                />
                {errorMsg && <span className="error-message">{errorMsg}</span>}
              </div>
              <button type="submit" className="login-btn">Authorize Access</button>
            </form>
          </div>
        </div>
      ) : (
        <div className="admin-dashboard-wrapper">
          <div className="admin-dashboard-header">
            <div>
              <span className="admin-badge">⚡ Management Portal</span>
              <h1>Admin Bookings List</h1>
              <p>Review customer reservations, search client records, and manage appointment states.</p>
            </div>
            <button className="logout-btn" onClick={() => {
              setIsAuthenticated(false);
              setPasscode("");
            }}>
              Lock Session
            </button>
          </div>

          <div className="admin-controls">
            <div className="admin-search">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search bookings by customer name or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="admin-total-counter">
              Total Recorded: <strong>{filteredBookings.length}</strong>
            </div>
          </div>

          {filteredBookings.length > 0 ? (
            <div className="admin-table-wrapper">
              <table className="admin-bookings-table">
                <thead>
                  <tr>
                    <th>Customer Info</th>
                    <th>Selected Service</th>
                    <th>Date & Time</th>
                    <th>Special Notes</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>
                        <div className="client-meta">
                          <strong className="client-name">{booking.name}</strong>
                          <span className="client-email">✉️ {booking.email || "N/A"}</span>
                          <span className="client-phone">📞 {booking.phone || "N/A"}</span>
                        </div>
                      </td>
                      <td>
                        <span className="service-tag">{booking.service}</span>
                      </td>
                      <td>
                        <div className="date-time-meta">
                          <span className="meta-date">📅 {booking.date}</span>
                          <span className="meta-time">🕒 {booking.time}</span>
                        </div>
                      </td>
                      <td>
                        <p className="table-notes">{booking.notes || "—"}</p>
                      </td>
                      <td>
                        <span className="admin-status-badge confirmed">Confirmed</span>
                      </td>
                      <td>
                        <button
                          className="action-btn delete"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="admin-empty-state">
              📂
              <h3>No Matching Bookings</h3>
              <p>We couldn't find any appointment records matching your query.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Admin;

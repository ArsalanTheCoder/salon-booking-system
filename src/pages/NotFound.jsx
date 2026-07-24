import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="notfound-page-container">
      <div className="notfound-card">
        <span className="notfound-icon">⚠️</span>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
        <Link to="/">
          <button className="notfound-btn">Back to Home Page</button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;

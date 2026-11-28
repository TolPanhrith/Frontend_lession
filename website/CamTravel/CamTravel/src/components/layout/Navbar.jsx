import { NavLink } from "react-router-dom";
import "./Navbar.css";

// NavLink changes the active menu style based on the current URL.
function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <NavLink to="/" className="brand" aria-label="CamTravel home">
          <span>Cam</span>
          <strong>Travel</strong>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/destinations">
            Destination <span className="chevron">⌄</span>
          </NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <div className="nav-actions">
          <button className="language-button" type="button">
            🇬🇧 English <span>⌄</span>
          </button>
          <button
            className="profile-button"
            type="button"
            aria-label="User profile"
          >
            ♙
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="footer-brand">
            Cam<span>Travel</span>
          </Link>
          <p>Discover Cambodia, one beautiful destination at a time.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="copyright">
        © 2026 CamTravel. Made for curious travelers.
      </div>
    </footer>
  );
}

export default Footer;

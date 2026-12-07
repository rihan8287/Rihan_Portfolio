
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>RIHAN<span>.</span></h2>
          <p>
            Helping brands grow through digital marketing,
            technology and creativity.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Connect</h3>
          <a href="https://wa.me/918287555397">WhatsApp ↗</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Rihan. All rights reserved.</p>
        <p>Designed with creativity and passion.</p>
      </div>
    </footer>
  );
}

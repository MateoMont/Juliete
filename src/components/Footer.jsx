
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <h2>JULIETE</h2>

        <nav className="footer-nav">
          <a href="#hotel">The Hotel</a>
          <a href="#suites">Suites</a>
          <a href="#experience">Experience</a>
          <a href="#gallery">Gallery</a>
          <a href="#booking">Reservations</a>
        </nav>

        <a
          href="mailto:stay@juliete.com"
          className="footer-email"
        >
          stay@juliete.com
        </a>

        <span className="footer-copy">
          © 2026 JULIETE
        </span>
      </div>
    </footer>
  );
}

export default Footer;


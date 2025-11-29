import "./index.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-left">
        <h1 className="footer-title">
          clove <span className="footer-logo">:)</span>
        </h1>
        <p className="footer-subtitle">D E N T A L</p>
      </div>

      <div className="footer-right">
        <p className="footer-links">
          Privacy Policy • Terms & Security • Accessibility
        </p>
        <hr className="footer-divider" />
        <p className="footer-copy">© 2024 Clove Dental. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

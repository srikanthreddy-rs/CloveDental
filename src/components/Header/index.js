import { LiaBookSolid } from "react-icons/lia";
import { FaPhone } from "react-icons/fa6";
import './index.css';

const Header = () => {
  return (
    <div className="header-container">
      <div className="header-logo">
        <h1 className="header-title">
            clove 
            <span className="head-logo">:)</span> 
        </h1>
        <p className="logo-highlight">D E N T A L</p>
      </div>
      <div className="book-appointment-container">
        <button type="button" className="header-button book-button">
          <LiaBookSolid className="book-icon" />
          Book Appointment
        </button>
        <button type="button" className="header-button1 contact-button">
          <FaPhone className="book-icon" />985-6589-510
        </button>
      </div>
    </div>
  );
};

export default Header;

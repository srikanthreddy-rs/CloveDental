import { BiRupee } from "react-icons/bi";
import "./index.css";

const CloveDentalClinics = () => {
  return (
    <div className="clove-dental-container">
      <h1 className="clove-dental-title">Expert Guidance for Healthy Services</h1>
      <p className="clove-dental-subtitle">
        Book your free consultation today and take the first step towards a healthy, beautiful smile.
      </p>

      <div className="clove-dental-main">
        <div className="clove-dental-form">
          <input type="text" placeholder="Name" className="clove-dental-input" />
          <input type="text" placeholder="Mobile Number" className="clove-dental-input" />
          <label className="clove-dental-checkbox">
            <input type="checkbox" />
            I agree to Clove Dental's terms and privacy policy and consent to contact via phone, email, or SMS.
          </label>
          <button type="button" className="clove-dental-btn">Book a Free Consultation</button>
        </div>

      
        <div className="clove-dental-plan">
          <img 
            src="https://i.postimg.cc/MKSP98nJ/image-453.png" 
            alt="Dental Healthy Plan" 
            className="clove-dental-plan-img" 
          />
          <div className="clove-dental-plan-content">
            <h2 className="clove-dental-plan-title">Dental Healthy Plan - Anniversary Plan</h2>
            <ul className="clove-dental-plan-list">
              <li><BiRupee /> 1,700 treatment voucher redeemable against any dental procedure</li>
              <li><BiRupee /> 1,000 additional voucher for any treatment</li>
              <li>Unlimited dental consultations & 2D X-rays for an entire year</li>
            </ul>

            <div className="clove-dental-offer">
              <p className="clove-dental-offer-label">Special Offer</p>
              <p className="clove-dental-offer-price">
                <BiRupee /> 399 
                <span className="clove-dental-offer-original"><BiRupee /> 51000</span>
              </p>
              <button type="button" className="clove-dental-offer-btn">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloveDentalClinics;

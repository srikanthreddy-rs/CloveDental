import { useState, useEffect } from 'react';
import Header from '../Header';
import Icons from '../Icons';
import DentalRoot from '../DentalRoot';
import Smiles from '../Smiles';
import DentalFeatures from '../DentalFeatures';
import PatientReview from '../PatientReview';
import BookAppointment from '../BookAppointment';
import Safety from '../Safety';
import GoogleReview from '../GoogleReview';
import CardContainer from '../CardContainer';
import CloveDentalClincs from '../CloveDentalClincs';
import FrequentlyQuestion from '../FequentlyQuestion';
import Footer from '../Footer';
import './index.css';

const Home = () => {
  const [captcha, setCaptcha] = useState('');

  const generateCaptcha = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captchaValue = '';
    for (let i = 0; i < 6; i++) {
      captchaValue += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptcha(captchaValue);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div className="home-page">
     
      <Header />
      <div className="home-container">
        <div className="home-main">
          <div className="home-image-container">
            <img
              className="home-image"
              src="https://i.ibb.co/9mkGqRRM/Frame-260934901.jpg"
              alt="Dental Clinic Banner"
            />
          </div>

          <div className="home-form-container">
            <h1 className="home-title">Get Expert Dental Guidance in Delhi</h1>
            <p className="home-description">
              Book your free consultation today and take the first step towards healthy, beautiful teeth.
            </p>

            <div className="home-form">
              <input type="text" className="home-input" placeholder="Name" />
              <input type="text" className="home-input" placeholder="Mobile Number" />
              
              <div className="home-captcha-container">
                <input type="text" className="home-input captcha-input" placeholder="Captcha" />
                <span className="home-captcha-text">{captcha}</span>
              </div>

              <div className="home-checkbox-container">
                <input type="checkbox" id="terms" className="home-checkbox" />
                <label htmlFor="terms" className="home-checkbox-label">
                  I agree to Clove Dental's terms and privacy policy and consent to contact via phone, email, or SMS.
                </label>
              </div>

              <button type="button" className="home-submit-button">
                Book a Free Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="home-icons">
          <Icons />
        </div>

        <div className="home-dental-root">
          <DentalRoot />
        </div>
      </div>

      <Smiles />
      <DentalFeatures />
      <PatientReview />
      <BookAppointment />
      <Safety />
      <GoogleReview />
      <CardContainer />
      <CloveDentalClincs />
      <FrequentlyQuestion />
      <Footer />
    </div>
  );
};

export default Home;

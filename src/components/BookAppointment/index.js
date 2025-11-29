import React, { useState, useEffect } from "react";
import "./index.css";

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    captchaInput: "",
    agree: false
  });
  const [captchaCode, setCaptchaCode] = useState("");
  const [errors, setErrors] = useState({});

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "";
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(formData.mobile))
      newErrors.mobile = "Enter a valid mobile number";
    if (formData.captchaInput !== captchaCode)
      newErrors.captchaInput = "Captcha does not match";
    if (!formData.agree) newErrors.agree = "You must accept the terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Appointment booked successfully!");
      setFormData({
        name: "",
        mobile: "",
        captchaInput: "",
        agree: false
      });
      generateCaptcha();
      setErrors({});
    }
  };

  return (
    <section className="appointment-wrapper">
      <h2 className="appointment-title">Book Your Free Consultation</h2>
      <p className="appointment-subtitle">
        Fill the form below and our dental expert will reach out to you.
      </p>
      <form className="appointment-form" onSubmit={handleSubmit}>
        <div className="appointment-row">
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className={`appointment-input ${errors.name ? "error" : ""}`}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="input-group">
            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className={`appointment-input ${errors.mobile ? "error" : ""}`}
            />
            {errors.mobile && <span className="error-msg">{errors.mobile}</span>}
          </div>
        </div>

        <div className="appointment-row">
          <div className="input-group captcha-group">
            <input
              type="text"
              name="captchaInput"
              placeholder="Enter Captcha"
              value={formData.captchaInput}
              onChange={handleChange}
              className={`appointment-input ${errors.captchaInput ? "error" : ""}`}
            />
            {errors.captchaInput && (
              <span className="error-msg">{errors.captchaInput}</span>
            )}
          </div>
          <div className="appointment-captcha-box">
            <span className="appointment-captcha-text">{captchaCode}</span>
            <button
              type="button"
              className="appointment-refresh-btn"
              onClick={generateCaptcha}
            >
              ↻
            </button>
          </div>
        </div>

        <div className="appointment-terms">
          <input
            type="checkbox"
            id="agree"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          <label htmlFor="agree">
            I agree to the terms, privacy policy and consent to contact.
          </label>
          {errors.agree && <span className="error-msg">{errors.agree}</span>}
        </div>

        <button type="submit" className="appointment-submit">
          Book Appointment
        </button>
      </form>
    </section>
  );
};

export default BookAppointment;

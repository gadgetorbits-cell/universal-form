import React, { useState } from 'react';
import './RegisterPage.css';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    dob: '',
    gender: 'Male',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your registration logic here
  };

  return (
    <div className="rp-register-container">
      {/* Background Image Section */}
      <div className="rp-background-wrapper">
        <img 
          src="/register-bg.png"
          alt="Registration Background" 
          className="rp-background-image"
          onError={(e) => {
            console.log('Background image failed to load');
            e.target.style.display = 'none';
            e.target.parentElement.classList.add('rp-gradient-fallback');
          }}
        />
        <div className="rp-background-overlay"></div>
      </div>

      {/* Form Card */}
      <div className="rp-register-card">
        {/* Login Icon beside title */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '4px', position: 'relative' }}>
          <img 
            src="/login-icon.png" 
            alt="Login" 
            className="rp-login-icon"
            style={{ width: '50px', height: '50px', objectFit: 'contain', marginLeft: '10px' }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <h1 className="rp-register-title" style={{ marginBottom: '0', marginRight: '30px' }}>Register Now</h1>
        </div>
        <p className="rp-register-subtitle">Please fill in your details to get started</p>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="rp-form-group">
            <label htmlFor="rp-fullName" className="rp-form-label">
              Full Name <span className="rp-required">*</span>
            </label>
            <div className="rp-input-wrapper">
              <span className="rp-input-icon">
                <img 
                  src="/user-icon.png" 
                  alt="User" 
                  className="rp-input-icon-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </span>
              <input
                type="text"
                id="rp-fullName"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                className="rp-form-input"
                required
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="rp-form-group">
            <label htmlFor="rp-email" className="rp-form-label">
              Email Address <span className="rp-required">*</span>
            </label>
            <div className="rp-input-wrapper">
              <span className="rp-input-icon">
                <img 
                  src="/email-icon.png" 
                  alt="Email" 
                  className="rp-input-icon-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </span>
              <input
                type="email"
                id="rp-email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                className="rp-form-input"
                required
              />
            </div>
          </div>

          {/* Mobile Number */}
          <div className="rp-form-group">
            <label htmlFor="rp-mobile" className="rp-form-label">
              Mobile Number <span className="rp-required">*</span>
            </label>
            <div className="rp-input-wrapper">
              <span className="rp-input-icon">
                <img 
                  src="/phone-icon.png" 
                  alt="Phone" 
                  className="rp-input-icon-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </span>
              <input
                type="tel"
                id="rp-mobile"
                name="mobile"
                placeholder="Enter your mobile number"
                value={formData.mobile}
                onChange={handleChange}
                className="rp-form-input"
                required
              />
            </div>
          </div>

          {/* Date of Birth */}
          <div className="rp-form-group">
            <label htmlFor="rp-dob" className="rp-form-label">
              Date of Birth <span className="rp-required">*</span>
            </label>
            <div className="rp-input-wrapper">
              <span className="rp-input-icon">
                <img 
                  src="/calendar-icon.png" 
                  alt="Calendar" 
                  className="rp-input-icon-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </span>
              <input
                type="text"
                id="rp-dob"
                name="dob"
                placeholder="DD / MM / YYYY"
                value={formData.dob}
                onChange={handleChange}
                className="rp-form-input"
                required
              />
            </div>
          </div>

          {/* Gender */}
          <div className="rp-form-group">
            <label className="rp-form-label">
              Gender <span className="rp-required">*</span>
            </label>
            <div className="rp-gender-options">
              {['Male', 'Female', 'Other'].map((option) => (
                <label key={option} className="rp-gender-option">
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={formData.gender === option}
                    onChange={handleChange}
                    className="rp-gender-radio"
                  />
                  {option === 'Male' && (
                    <img 
                      src="/male-icon.png" 
                      alt="Male" 
                      className="rp-gender-icon"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  {option === 'Female' && (
                    <img 
                      src="/female-icon.png" 
                      alt="Female" 
                      className="rp-gender-icon"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  {option === 'Other' && (
                    <img 
                      src="/other-icon.png" 
                      alt="Other" 
                      className="rp-gender-icon"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  {option}
                </label>
              ))}
            </div>
          </div>

          {/* Register Button */}
          <button type="submit" className="rp-register-button">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
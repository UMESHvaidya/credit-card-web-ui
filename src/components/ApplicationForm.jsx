import { useState } from 'react';
import './ApplicationForm.css';

function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    
    // Address
    address: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Employment
    employmentStatus: '',
    employer: '',
    annualIncome: '',
    
    // Card Selection
    cardTier: 'platinum'
  });

  const [errors, setErrors] = useState({});

  const totalSteps = 4;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    }
    
    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
      if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    }
    
    if (step === 3) {
      if (!formData.employmentStatus) newErrors.employmentStatus = 'Employment status is required';
      if (!formData.annualIncome) newErrors.annualIncome = 'Annual income is required';
      if (formData.employmentStatus === 'employed' && !formData.employer.trim()) {
        newErrors.employer = 'Employer name is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      console.log('Form submitted:', formData);
      alert('Application submitted successfully! We\'ll review your application and get back to you soon.');
      // Reset form
      setCurrentStep(1);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        employmentStatus: '',
        employer: '',
        annualIncome: '',
        cardTier: 'platinum'
      });
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  return (
    <section className="application-form" id="apply">
      <div className="container">
        <div className="form-header">
          <h2 className="section-title">Apply Now</h2>
          <p className="section-subtitle">
            Complete your application in just a few minutes
          </p>
        </div>

        <div className="form-container">
          {/* Progress Bar */}
          <div className="progress-section">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="progress-steps">
              {[1, 2, 3, 4].map(step => (
                <div 
                  key={step}
                  className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}
                >
                  <div className="step-circle">
                    {currentStep > step ? '✓' : step}
                  </div>
                  <span className="step-label">
                    {step === 1 && 'Personal'}
                    {step === 2 && 'Address'}
                    {step === 3 && 'Employment'}
                    {step === 4 && 'Review'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="application-steps">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="form-step" data-step="1">
                <h3 className="step-title">Personal Information</h3>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className={errors.firstName ? 'error' : ''}
                      placeholder="John"
                    />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                  </div>

                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className={errors.lastName ? 'error' : ''}
                      placeholder="Doe"
                    />
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={errors.email ? 'error' : ''}
                      placeholder="john.doe@example.com"
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={errors.phone ? 'error' : ''}
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>

                  <div className="form-group full-width">
                    <label>Date of Birth *</label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      className={errors.dateOfBirth ? 'error' : ''}
                    />
                    {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Address */}
            {currentStep === 2 && (
              <div className="form-step" data-step="2">
                <h3 className="step-title">Address Information</h3>
                
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label>Street Address *</label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={errors.address ? 'error' : ''}
                      placeholder="123 Main Street"
                    />
                    {errors.address && <span className="error-message">{errors.address}</span>}
                  </div>

                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className={errors.city ? 'error' : ''}
                      placeholder="New York"
                    />
                    {errors.city && <span className="error-message">{errors.city}</span>}
                  </div>

                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className={errors.state ? 'error' : ''}
                      placeholder="NY"
                    />
                    {errors.state && <span className="error-message">{errors.state}</span>}
                  </div>

                  <div className="form-group">
                    <label>ZIP Code *</label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => handleInputChange('zipCode', e.target.value)}
                      className={errors.zipCode ? 'error' : ''}
                      placeholder="10001"
                    />
                    {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Employment */}
            {currentStep === 3 && (
              <div className="form-step" data-step="3">
                <h3 className="step-title">Employment Information</h3>
                
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label>Employment Status *</label>
                    <select
                      value={formData.employmentStatus}
                      onChange={(e) => handleInputChange('employmentStatus', e.target.value)}
                      className={errors.employmentStatus ? 'error' : ''}
                    >
                      <option value="">Select status</option>
                      <option value="employed">Employed</option>
                      <option value="self-employed">Self-Employed</option>
                      <option value="retired">Retired</option>
                      <option value="student">Student</option>
                    </select>
                    {errors.employmentStatus && <span className="error-message">{errors.employmentStatus}</span>}
                  </div>

                  {(formData.employmentStatus === 'employed' || formData.employmentStatus === 'self-employed') && (
                    <div className="form-group full-width">
                      <label>Employer Name *</label>
                      <input
                        type="text"
                        value={formData.employer}
                        onChange={(e) => handleInputChange('employer', e.target.value)}
                        className={errors.employer ? 'error' : ''}
                        placeholder="Company Name"
                      />
                      {errors.employer && <span className="error-message">{errors.employer}</span>}
                    </div>
                  )}

                  <div className="form-group full-width">
                    <label>Annual Income *</label>
                    <select
                      value={formData.annualIncome}
                      onChange={(e) => handleInputChange('annualIncome', e.target.value)}
                      className={errors.annualIncome ? 'error' : ''}
                    >
                      <option value="">Select income range</option>
                      <option value="0-25k">$0 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-75k">$50,000 - $75,000</option>
                      <option value="75k-100k">$75,000 - $100,000</option>
                      <option value="100k+">$100,000+</option>
                    </select>
                    {errors.annualIncome && <span className="error-message">{errors.annualIncome}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Card Selection */}
            {currentStep === 4 && (
              <div className="form-step" data-step="4">
                <h3 className="step-title">Review & Select Card</h3>
                
                <div className="review-section">
                  <div className="review-group">
                    <h4>Personal Information</h4>
                    <div className="review-item">
                      <span>Name:</span>
                      <span>{formData.firstName} {formData.lastName}</span>
                    </div>
                    <div className="review-item">
                      <span>Email:</span>
                      <span>{formData.email}</span>
                    </div>
                    <div className="review-item">
                      <span>Phone:</span>
                      <span>{formData.phone}</span>
                    </div>
                  </div>

                  <div className="review-group">
                    <h4>Address</h4>
                    <div className="review-item">
                      <span>Location:</span>
                      <span>{formData.address}, {formData.city}, {formData.state} {formData.zipCode}</span>
                    </div>
                  </div>

                  <div className="review-group">
                    <h4>Employment</h4>
                    <div className="review-item">
                      <span>Status:</span>
                      <span>{formData.employmentStatus}</span>
                    </div>
                    {formData.employer && (
                      <div className="review-item">
                        <span>Employer:</span>
                        <span>{formData.employer}</span>
                      </div>
                    )}
                    <div className="review-item">
                      <span>Income:</span>
                      <span>{formData.annualIncome}</span>
                    </div>
                  </div>
                </div>

                <div className="card-selection">
                  <h4>Select Your Card Tier</h4>
                  <div className="tier-cards">
                    {['platinum', 'gold', 'silver'].map(tier => (
                      <div
                        key={tier}
                        className={`tier-card ${formData.cardTier === tier ? 'selected' : ''}`}
                        onClick={() => handleInputChange('cardTier', tier)}
                      >
                        <div className="tier-icon">
                          {tier === 'platinum' && '💎'}
                          {tier === 'gold' && '👑'}
                          {tier === 'silver' && '⭐'}
                        </div>
                        <h5>{tier.charAt(0).toUpperCase() + tier.slice(1)}</h5>
                        <p className="tier-fee">
                          {tier === 'platinum' && '$550/year'}
                          {tier === 'gold' && '$250/year'}
                          {tier === 'silver' && '$95/year'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="form-navigation">
              {currentStep > 1 && (
                <button type="button" onClick={prevStep} className="btn btn-secondary">
                  Previous
                </button>
              )}
              
              {currentStep < totalSteps ? (
                <button type="button" onClick={nextStep} className="btn btn-primary">
                  Next Step
                </button>
              ) : (
                <button type="submit" className="btn btn-primary">
                  Submit Application
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ApplicationForm;

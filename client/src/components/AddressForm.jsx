import React, { useState, useEffect } from 'react';

const AddressForm = ({ onSave, onCancel, newAddress, isLoading }) => {
  const [formData, setFormData] = useState(newAddress || {});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(newAddress || {});
    setErrors({});
  }, [newAddress]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.street?.trim()) newErrors.street = 'Street address is required.';
    if (!formData.city?.trim()) newErrors.city = 'City is required.';
    if (!formData.state?.trim()) newErrors.state = 'State is required.';
    if (!formData.zipCode?.trim()) {
      newErrors.zipCode = 'ZIP Code is required.';
    } else if (!/^\d{6}$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Please enter a valid 6-digit ZIP Code.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
    } else {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="address-form">
      <h3 className="address-form-title">Add a new address</h3>
      <div className="form-group">
        <label htmlFor="street">Street Address</label>
        <input
          type="text"
          id="street"
          name="street"
          value={formData.street || ''}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
        {errors.street && <p className="error-text">{errors.street}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="city">City</label>
        <input
          type="text"
          id="city"
          name="city"
          value={formData.city || ''}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
        {errors.city && <p className="error-text">{errors.city}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="state">State</label>
        <input
          type="text"
          id="state"
          name="state"
          value={formData.state || ''}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
        {errors.state && <p className="error-text">{errors.state}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="zipCode">ZIP Code</label>
        <input
          type="text"
          id="zipCode"
          name="zipCode"
          value={formData.zipCode || ''}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
        {errors.zipCode && <p className="error-text">{errors.zipCode}</p>}
      </div>
      <div className="address-form-actions">
        <button type="submit" className="save-btn" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save Address'}
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel} disabled={isLoading}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddressForm;
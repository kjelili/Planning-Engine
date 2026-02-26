import React, { useState } from 'react';
import './ProposalForm.css';

const ProposalForm = ({ onSubmit, loading, selectedSite }) => {
  const [formData, setFormData] = useState({
    development_type: 'extension',
    height: '',
    storeys: '',
    footprint_increase: '',
    conservation_area: false,
    listed_status: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.height || !formData.storeys || !formData.footprint_increase) {
      alert('Please fill in all required fields');
      return;
    }

    const proposal = {
      ...formData,
      height: parseFloat(formData.height),
      storeys: parseInt(formData.storeys),
      footprint_increase: parseFloat(formData.footprint_increase)
    };

    onSubmit(proposal);
  };

  return (
    <div className="proposal-form-container">
      <h2>Proposal Parameters</h2>
      <form onSubmit={handleSubmit} className="proposal-form">
        <div className="form-group">
          <label htmlFor="development_type">Development Type *</label>
          <select
            id="development_type"
            name="development_type"
            value={formData.development_type}
            onChange={handleChange}
            className="form-input"
          >
            <option value="extension">Extension</option>
            <option value="new_build">New Build</option>
            <option value="change_of_use">Change of Use</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="height">Height (meters) *</label>
            <input
              type="number"
              id="height"
              name="height"
              value={formData.height}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.1"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="storeys">Storeys *</label>
            <input
              type="number"
              id="storeys"
              name="storeys"
              value={formData.storeys}
              onChange={handleChange}
              min="1"
              max="10"
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="footprint_increase">Footprint Increase (%) *</label>
          <input
            type="number"
            id="footprint_increase"
            name="footprint_increase"
            value={formData.footprint_increase}
            onChange={handleChange}
            min="0"
            max="200"
            step="1"
            className="form-input"
            required
          />
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="conservation_area"
              checked={formData.conservation_area}
              onChange={handleChange}
              className="checkbox-input"
            />
            <span>Conservation Area</span>
          </label>
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="listed_status"
              checked={formData.listed_status}
              onChange={handleChange}
              className="checkbox-input"
            />
            <span>Listed Building Status</span>
          </label>
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="loading-spinner"></span>
              Analyzing...
            </>
          ) : (
            'Get Prediction'
          )}
        </button>
      </form>
    </div>
  );
};

export default ProposalForm;

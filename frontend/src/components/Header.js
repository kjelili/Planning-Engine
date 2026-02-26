import React from 'react';
import './Header.css';

const Header = ({ onReset }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">🏗️</div>
          <div>
            <h1>Planning Probability Engine</h1>
            <p className="tagline">AI-Powered Planning Approval Prediction</p>
          </div>
        </div>
        <button onClick={onReset} className="reset-btn">
          New Analysis
        </button>
      </div>
    </header>
  );
};

export default Header;

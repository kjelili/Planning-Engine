import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import './PredictionResults.css';

const PredictionResults = ({ prediction }) => {
  const getProbabilityColor = (prob) => {
    if (prob >= 70) return 'high';
    if (prob >= 50) return 'medium';
    return 'low';
  };

  const probabilityClass = getProbabilityColor(prediction.approval_probability);

  return (
    <div className="prediction-results">
      <div className={`probability-card ${probabilityClass}`}>
        <div className="probability-header">
          <h3>Approval Probability</h3>
          <span className="confidence-badge">
            {prediction.confidence}% confidence
          </span>
        </div>
        <div className="probability-value">
          {prediction.approval_probability}%
        </div>
        <div className="probability-subtitle">
          Based on {prediction.based_on_cases} similar cases
        </div>
      </div>

      {prediction.explainability_factors && prediction.explainability_factors.length > 0 && (
        <div className="explainability-section">
          <h4>Key Factors</h4>
          <div className="factors-list">
            {prediction.explainability_factors.map((factor, index) => (
              <div
                key={index}
                className={`factor-item ${factor.type}`}
              >
                <div className="factor-icon">
                  {factor.type === 'positive' ? (
                    <TrendingUp size={18} />
                  ) : (
                    <TrendingDown size={18} />
                  )}
                </div>
                <div className="factor-content">
                  <div className="factor-header">
                    <span className="factor-name">{factor.factor}</span>
                    <span className={`factor-impact ${factor.type}`}>
                      {factor.type === 'positive' ? '+' : ''}{factor.impact}%
                    </span>
                  </div>
                  <p className="factor-description">{factor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {prediction.risk_flags && prediction.risk_flags.length > 0 && (
        <div className="risk-flags-section">
          <h4>
            <AlertTriangle size={18} />
            Risk Flags
          </h4>
          <div className="risk-flags-list">
            {prediction.risk_flags.map((flag, index) => (
              <div key={index} className="risk-flag">
                {flag}
              </div>
            ))}
          </div>
        </div>
      )}

      {prediction.policy_conflicts && prediction.policy_conflicts.length > 0 && (
        <div className="policy-conflicts-section">
          <h4>Policy Conflicts</h4>
          <div className="conflicts-list">
            {prediction.policy_conflicts.map((conflict, index) => (
              <div key={index} className="conflict-item">
                {conflict}
              </div>
            ))}
          </div>
        </div>
      )}

      {prediction.precedents && prediction.precedents.length > 0 && (
        <div className="precedents-section">
          <h4>Comparable Cases</h4>
          <div className="precedents-list">
            {prediction.precedents.map((precedent, index) => (
              <div
                key={index}
                className={`precedent-item ${precedent.outcome}`}
              >
                <div className="precedent-header">
                  <div className="precedent-outcome">
                    {precedent.outcome === 'approved' ? (
                      <CheckCircle size={16} />
                    ) : (
                      <XCircle size={16} />
                    )}
                    <span className="outcome-text">
                      {precedent.outcome.charAt(0).toUpperCase() + precedent.outcome.slice(1)}
                    </span>
                  </div>
                  <span className="similarity-score">
                    {Math.round(precedent.similarity_score * 100)}% similar
                  </span>
                </div>
                <div className="precedent-address">{precedent.address}</div>
                {precedent.officer_reasoning && (
                  <div className="precedent-reasoning">
                    {precedent.officer_reasoning}
                  </div>
                )}
                {precedent.approval_date && (
                  <div className="precedent-date">
                    {new Date(precedent.approval_date).toLocaleDateString()}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionResults;

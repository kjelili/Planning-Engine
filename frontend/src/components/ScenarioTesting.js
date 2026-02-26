import React, { useState } from 'react';
import './ScenarioTesting.css';

const ScenarioTesting = ({ site, baseProposal }) => {
  const [scenarios, setScenarios] = useState([
    {
      name: 'Base',
      ...baseProposal
    },
    {
      name: 'Option A',
      development_type: baseProposal.development_type,
      height: baseProposal.height * 0.8,
      storeys: Math.max(1, baseProposal.storeys - 1),
      footprint_increase: baseProposal.footprint_increase * 0.8,
      conservation_area: baseProposal.conservation_area,
      listed_status: baseProposal.listed_status
    },
    {
      name: 'Option B',
      development_type: baseProposal.development_type,
      height: baseProposal.height * 0.9,
      storeys: baseProposal.storeys,
      footprint_increase: baseProposal.footprint_increase * 0.9,
      conservation_area: baseProposal.conservation_area,
      listed_status: baseProposal.listed_status
    }
  ]);

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/scenario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          site: site,
          scenarios: scenarios.map(s => ({
            development_type: s.development_type,
            height: s.height,
            storeys: s.storeys,
            footprint_increase: s.footprint_increase,
            conservation_area: s.conservation_area,
            listed_status: s.listed_status
          }))
        }),
      });

      if (!response.ok) {
        throw new Error('Scenario comparison failed');
      }

      const data = await response.json();
      setResults(data.comparisons);
    } catch (error) {
      console.error('Error comparing scenarios:', error);
      alert('Failed to compare scenarios. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateScenario = (index, field, value) => {
    const updated = [...scenarios];
    updated[index] = {
      ...updated[index],
      [field]: field === 'storeys' || field === 'conservation_area' || field === 'listed_status'
        ? (field === 'storeys' ? parseInt(value) : value === 'true' || value === true)
        : parseFloat(value)
    };
    setScenarios(updated);
    setResults(null); // Clear results when scenarios change
  };

  const getProbabilityColor = (prob) => {
    if (prob >= 70) return 'high';
    if (prob >= 50) return 'medium';
    return 'low';
  };

  return (
    <div className="scenario-testing">
      <h3>Scenario Testing</h3>
      <p className="scenario-description">
        Compare different design options to see how they affect approval probability.
      </p>

      <div className="scenarios-list">
        {scenarios.map((scenario, index) => (
          <div key={index} className="scenario-card">
            <div className="scenario-header">
              <h4>{scenario.name}</h4>
              {results && results[index] && (
                <div className={`scenario-probability ${getProbabilityColor(results[index].approval_probability)}`}>
                  {results[index].approval_probability}%
                </div>
              )}
            </div>
            
            <div className="scenario-params">
              <div className="param-row">
                <label>Height (m)</label>
                <input
                  type="number"
                  value={scenario.height}
                  onChange={(e) => updateScenario(index, 'height', e.target.value)}
                  step="0.1"
                  min="0"
                  max="100"
                />
              </div>
              
              <div className="param-row">
                <label>Storeys</label>
                <input
                  type="number"
                  value={scenario.storeys}
                  onChange={(e) => updateScenario(index, 'storeys', e.target.value)}
                  min="1"
                  max="10"
                />
              </div>
              
              <div className="param-row">
                <label>Footprint (%)</label>
                <input
                  type="number"
                  value={scenario.footprint_increase}
                  onChange={(e) => updateScenario(index, 'footprint_increase', e.target.value)}
                  step="1"
                  min="0"
                  max="200"
                />
              </div>
            </div>

            {results && results[index] && results[index].key_factors && (
              <div className="scenario-factors">
                <strong>Key factors:</strong>
                <ul>
                  {results[index].key_factors.map((factor, i) => (
                    <li key={i}>{factor}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleCompare}
        className="btn-primary"
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="loading-spinner"></span>
            Comparing...
          </>
        ) : (
          'Compare Scenarios'
        )}
      </button>

      {results && (
        <div className="comparison-table">
          <h4>Comparison Summary</h4>
          <table>
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Height</th>
                <th>Storeys</th>
                <th>Footprint</th>
                <th>Approval %</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result, index) => (
                <tr key={index}>
                  <td><strong>{result.scenario_name}</strong></td>
                  <td>{result.parameters.height}m</td>
                  <td>{result.parameters.storeys}</td>
                  <td>{result.parameters.footprint_increase}%</td>
                  <td>
                    <span className={`probability-badge ${getProbabilityColor(result.approval_probability)}`}>
                      {result.approval_probability}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ScenarioTesting;

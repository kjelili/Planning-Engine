import React, { useState } from 'react';
import './App.css';
import MapView from './components/MapView';
import ProposalForm from './components/ProposalForm';
import PredictionResults from './components/PredictionResults';
import ScenarioTesting from './components/ScenarioTesting';
import Header from './components/Header';

function App() {
  const [selectedSite, setSelectedSite] = useState(null);
  const [proposalData, setProposalData] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [showScenarios, setShowScenarios] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSiteSelect = (site) => {
    setSelectedSite(site);
    setPrediction(null);
    setProposalData(null);
  };

  const handleProposalSubmit = async (data) => {
    if (!selectedSite) {
      alert('Please select a site on the map first');
      return;
    }

    setLoading(true);
    setProposalData(data);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          site: selectedSite,
          proposal: data,
        }),
      });

      if (!response.ok) {
        throw new Error('Prediction failed');
      }

      const result = await response.json();
      setPrediction(result);
    } catch (error) {
      console.error('Error fetching prediction:', error);
      alert('Failed to get prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedSite(null);
    setProposalData(null);
    setPrediction(null);
    setShowScenarios(false);
  };

  return (
    <div className="App">
      <Header onReset={handleReset} />
      <div className="app-container">
        <div className="main-content">
          <div className="map-section">
            <MapView
              onSiteSelect={handleSiteSelect}
              selectedSite={selectedSite}
            />
          </div>
          
          <div className="sidebar">
            {!selectedSite ? (
              <div className="welcome-message">
                <h2>Welcome to Planning Probability Engine</h2>
                <p>Drop a pin on the map to select a site and get started with your planning prediction.</p>
              </div>
            ) : (
              <>
                <ProposalForm
                  onSubmit={handleProposalSubmit}
                  loading={loading}
                  selectedSite={selectedSite}
                />
                
                {prediction && (
                  <>
                    <PredictionResults prediction={prediction} />
                    <div className="scenario-toggle">
                      <button
                        onClick={() => setShowScenarios(!showScenarios)}
                        className="btn-secondary"
                      >
                        {showScenarios ? 'Hide' : 'Show'} Scenario Testing
                      </button>
                    </div>
                    {showScenarios && (
                      <ScenarioTesting
                        site={selectedSite}
                        baseProposal={proposalData}
                      />
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

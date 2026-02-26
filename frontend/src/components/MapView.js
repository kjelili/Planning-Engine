import React, { useCallback, useState, useEffect } from 'react';
import Map, { Marker } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './MapView.css';

const MAPBOX_TOKEN = process.env.REACT_APP_MAPBOX_TOKEN || 'your_mapbox_token_here';

const MapView = ({ onSiteSelect, selectedSite }) => {
  useEffect(() => {
    if (!MAPBOX_TOKEN || MAPBOX_TOKEN === 'your_mapbox_token_here') {
      console.error('Mapbox token is missing! Please set REACT_APP_MAPBOX_TOKEN in .env file');
    }
  }, []);
  const [viewState, setViewState] = useState({
    longitude: -0.1276,
    latitude: 51.5074,
    zoom: 12
  });

  const handleMapClick = useCallback((event) => {
    const { lng, lat } = event.lngLat;
    const site = {
      latitude: lat,
      longitude: lng,
      address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`
    };
    onSiteSelect(site);
  }, [onSiteSelect]);

  if (!MAPBOX_TOKEN || MAPBOX_TOKEN === 'your_mapbox_token_here') {
    return (
      <div className="map-container map-error">
        <div className="map-error-message">
          <h3>⚠️ Mapbox Token Required</h3>
          <p>Please set your Mapbox token in the <code>.env</code> file:</p>
          <code>REACT_APP_MAPBOX_TOKEN=your_token_here</code>
          <p style={{ marginTop: '16px' }}>
            <a href="https://account.mapbox.com/access-tokens/" target="_blank" rel="noopener noreferrer">
              Get your free token here
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        onClick={handleMapClick}
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
      >
        {selectedSite && (
          <Marker
            longitude={selectedSite.longitude}
            latitude={selectedSite.latitude}
            anchor="bottom"
          >
            <div className="custom-marker">
              <div className="marker-pin"></div>
            </div>
          </Marker>
        )}
      </Map>
      <div className="map-overlay">
        <div className="map-instructions">
          {!selectedSite ? (
            <p>📍 Click on the map to select a site</p>
          ) : (
            <p>✅ Site selected: {selectedSite.address}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapView;

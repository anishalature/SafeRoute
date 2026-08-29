import React, { useEffect, useRef, useState } from 'react';

function MapPage() {
  const mapRef = useRef(null);
  const routingControlRef = useRef(null);
  
  const [startLoc, setStartLoc] = useState('Pune, India');
  const [destLoc, setDestLoc] = useState('Mumbai, India');

  useEffect(() => {
    const L = window.L;
    if (!L || mapRef.current !== null) return;

    // Initialize Map centered on Pune
    const map = L.map('map').setView([18.5204, 73.8567], 12);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Geocoding helper using OpenStreetMap Nominatim
  const geocodeLocation = async (query) => {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (data && data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
    throw new Error(`Location "${query}" not found.`);
  };

  // Handle Find Route button click
  const handleCalculateRoute = async () => {
    const L = window.L;
    if (!L || !mapRef.current) return;

    try {
      const startCoords = await geocodeLocation(startLoc);
      const destCoords = await geocodeLocation(destLoc);

      // Remove previous route if it exists
      if (routingControlRef.current) {
        mapRef.current.removeControl(routingControlRef.current);
      }

      // Render new route
      const routingControl = L.Routing.control({
        waypoints: [
          L.latLng(startCoords[0], startCoords[1]),
          L.latLng(destCoords[0], destCoords[1])
        ],
        routeWhileDragging: true
      }).addTo(mapRef.current);

      routingControlRef.current = routingControl;

      // Update Safety Score on route calculation
      routingControl.on('routesfound', function(e) {
        const summary = e.routes[0].summary;
        const distanceKm = summary.totalDistance / 1000;
        const score = Math.max(60, Math.floor(98 - (distanceKm * 0.5)));

        const badge = document.getElementById('safety-score-display');
        if (badge) {
          const badgeColor = score > 80 ? '#28a745' : score > 60 ? '#ffc107' : '#dc3545';
          badge.style.backgroundColor = badgeColor;
          badge.style.color = 'white';
          badge.innerHTML = `<strong>Safety Score:</strong> ${score}/100 | <strong>Distance:</strong> ${distanceKm.toFixed(2)} km`;
        }
      });
    } catch (err) {
      alert(err.message);
    }
  };

  // Use current browser location as start location
  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setStartLoc(`${latitude}, ${longitude}`);
      }, () => {
        alert("Unable to retrieve your location.");
      });
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2>SafeRoute Navigation & Safety Score</h2>
      
      {/* Route Selection Form */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="Start Location" 
          value={startLoc} 
          onChange={(e) => setStartLoc(e.target.value)}
          style={{ flex: '1', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button 
          onClick={handleUseCurrentLocation}
          style={{ padding: '10px 15px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          📍 Use Current Location
        </button>
        <input 
          type="text" 
          placeholder="Destination Location" 
          value={destLoc} 
          onChange={(e) => setDestLoc(e.target.value)}
          style={{ flex: '1', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button 
          onClick={handleCalculateRoute}
          style={{ padding: '10px 20px', background: '#0d6efd', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Find Safe Route
        </button>
      </div>

      {/* Safety Score Banner */}
      <div 
        id="safety-score-display" 
        style={{ 
          marginBottom: '15px', 
          padding: '12px', 
          background: '#17a2b8', 
          color: 'white', 
          borderRadius: '6px'
        }}
      >
        Enter start & destination locations and click "Find Safe Route".
      </div>

      {/* Map Container */}
      <div id="map" style={{ height: '500px', width: '100%', borderRadius: '8px' }}></div>
    </div>
  );
}

export default MapPage;
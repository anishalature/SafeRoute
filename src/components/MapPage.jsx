import React, { useEffect, useRef } from 'react';

function MapPage() {
  const mapRef = useRef(null);

  useEffect(() => {
    const L = window.L;
    if (!L || mapRef.current !== null) return;

    // Initialize Map
    const map = L.map('map').setView([18.5204, 73.8567], 13);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    // Add Interactive Route Controls
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(18.5204, 73.8567), // Start location (Pune)
        L.latLng(18.5304, 73.8467)  // Destination
      ],
      routeWhileDragging: true
    }).addTo(map);

    // Calculate Safety Score on Route Change
    routingControl.on('routesfound', function(e) {
      const summary = e.routes[0].summary;
      const distanceKm = summary.totalDistance / 1000;
      const score = Math.max(60, Math.floor(98 - (distanceKm * 1.5)));

      const badge = document.getElementById('safety-score-display');
      if (badge) {
        const badgeColor = score > 80 ? '#28a745' : score > 60 ? '#ffc107' : '#dc3545';
        badge.style.backgroundColor = badgeColor;
        badge.style.color = 'white';
        badge.innerHTML = `<strong>Safety Score:</strong> ${score}/100 | <strong>Distance:</strong> ${distanceKm.toFixed(2)} km`;
      }
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>SafeRoute Map & Navigation</h2>
      <div 
        id="safety-score-display" 
        style={{ 
          marginBottom: '15px', 
          padding: '12px', 
          background: '#17a2b8', 
          color: 'white', 
          borderRadius: '6px',
          fontWeight: '500' 
        }}
      >
        Calculating route safety score...
      </div>
      <div id="map" style={{ height: '500px', width: '100%', borderRadius: '8px' }}></div>
    </div>
  );
}

export default MapPage;
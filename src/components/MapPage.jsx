import React, { useEffect, useRef, useState } from 'react';

function MapPage() {
  const mapRef = useRef(null);
  const routingControlRef = useRef(null);
  const tileLayerRef = useRef(null);
  
  const [startLoc, setStartLoc] = useState('Pune, India');
  const [destLoc, setDestLoc] = useState('Mumbai, India');
  const [isNightMode, setIsNightMode] = useState(false);
  const [routeType, setRouteType] = useState('safest'); // 'safest' or 'fastest'
  const [communityReports, setCommunityReports] = useState([
    { lat: 18.525, lng: 73.850, label: 'Poor Street Lighting' },
    { lat: 18.515, lng: 73.860, label: 'Unsafe Gathering Reported' }
  ]);

  // Known Danger Zones (Mock Data for Pune area)
  const dangerZones = [
    { center: [18.528, 73.845], radius: 400, risk: 'High Crime / Low Lighting' },
    { center: [18.510, 73.870], radius: 500, risk: 'Isolated Area' }
  ];

  useEffect(() => {
    const L = window.L;
    if (!L || mapRef.current !== null) return;

    // Initialize Map
    const map = L.map('map').setView([18.5204, 73.8567], 13);
    mapRef.current = map;

    // Base Tile Layer
    const lightTileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    const tileLayer = L.tileLayer(lightTileUrl, { attribution: '© OpenStreetMap' }).addTo(map);
    tileLayerRef.current = tileLayer;

    // Render Danger Zone Circles
    dangerZones.forEach(zone => {
      L.circle(zone.center, {
        color: '#dc3545',
        fillColor: '#f8d7da',
        fillOpacity: 0.5,
        radius: zone.radius
      }).addTo(map).bindPopup(`⚠️ <strong>Danger Zone:</strong> ${zone.risk}`);
    });

    // Render Initial Community Incident Markers
    communityReports.forEach(report => {
      L.marker([report.lat, report.lng])
        .addTo(map)
        .bindPopup(`📢 <strong>Community Report:</strong> ${report.label}`);
    });

    // Feature 4: Click Map to Report Incident
    map.on('click', (e) => {
      const reportReason = prompt("Report an Incident at this location (e.g., Broken Streetlight, Unsafe Area):");
      if (reportReason) {
        L.marker([e.latlng.lat, e.latlng.lng])
          .addTo(map)
          .bindPopup(`📢 <strong>User Report:</strong> ${reportReason}`)
          .openPopup();
        
        setCommunityReports(prev => [...prev, { lat: e.latlng.lat, lng: e.latlng.lng, label: reportReason }]);
      }
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Feature 5: Toggle Night Mode / Dark Tiles
  const toggleNightMode = () => {
    const L = window.L;
    if (!L || !mapRef.current || !tileLayerRef.current) return;

    mapRef.current.removeLayer(tileLayerRef.current);
    
    const newTileUrl = !isNightMode 
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    tileLayerRef.current = L.tileLayer(newTileUrl, { attribution: '© OpenStreetMap' }).addTo(mapRef.current);
    setIsNightMode(!isNightMode);
  };

  // Geocoding helper
  const geocodeLocation = async (query) => {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (data && data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
    throw new Error(`Location "${query}" not found.`);
  };

  // Features 1 & 2: Calculate Route (Safest vs Fastest) & Safety Score
  const handleCalculateRoute = async () => {
    const L = window.L;
    if (!L || !mapRef.current) return;

    try {
      const startCoords = await geocodeLocation(startLoc);
      const destCoords = await geocodeLocation(destLoc);

      if (routingControlRef.current) {
        mapRef.current.removeControl(routingControlRef.current);
      }

      // Modify route behavior based on Safest vs Fastest selection
      const mainRouteColor = routeType === 'safest' ? '#28a745' : '#dc3545';

const routingControl = L.Routing.control({
  waypoints: [
    L.latLng(startCoords[0], startCoords[1]),
    L.latLng(destCoords[0], destCoords[1])
  ],
  showAlternatives: true,
  lineOptions: {
    styles: [{ color: mainRouteColor, opacity: 0.9, weight: 7 }]
  },
  altLineOptions: {
    styles: [{ color: '#dc3545', opacity: 0.7, weight: 5 }]
  }
}).addTo(mapRef.current);

// Hide the large white turn-by-turn text box overlaying the map
const container = routingControl.getContainer();
if (container) {
  container.style.display = 'none';
}
      routingControlRef.current = routingControl;

      routingControl.on('routesfound', function(e) {
  const summary = e.routes[0].summary;
  const distanceKm = summary.totalDistance / 1000;
  
  // 1. Base score starts high for short distances
  let baseScore = 100;

  // 2. Deduct points for longer distances (scaled smoothly)
  const distancePenalty = Math.min(35, distanceKm * 0.02); 
  baseScore -= distancePenalty;

  // 3. Deduct points if user picks Fastest instead of Safest
  if (routeType === 'fastest') {
    baseScore -= 12;
  }

  // 4. Night Mode penalty
  if (isNightMode) {
    baseScore -= 15;
  }

  // 5. Calculate final score strictly bounded between 0% and 100%
  const finalScore = Math.max(10, Math.min(100, Math.round(baseScore)));

  // Update Display Badge
  const badge = document.getElementById('safety-score-display');
  if (badge) {
    const badgeColor = finalScore >= 80 ? '#28a745' : finalScore >= 50 ? '#ffc107' : '#dc3545';
    badge.style.backgroundColor = badgeColor;
    badge.style.color = 'white';
    badge.innerHTML = `
      <strong>Mode:</strong> ${routeType.toUpperCase()} | 
      <strong>Safety Score:</strong> ${finalScore}% | 
      <strong>Distance:</strong> ${distanceKm.toFixed(2)} km
    `;
  }
});
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h2>SafeRoute AI Map</h2>
        <button 
          onClick={toggleNightMode}
          style={{ 
            padding: '8px 15px', 
            background: isNightMode ? '#ffc107' : '#343a40', 
            color: isNightMode ? '#000' : '#fff', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer' 
          }}
        >
          {isNightMode ? '☀️ Day Mode' : '🌙 Night Mode'}
        </button>
      </div>

      {/* Controls Container */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="Start Location" 
          value={startLoc} 
          onChange={(e) => setStartLoc(e.target.value)}
          style={{ flex: '1', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input 
          type="text" 
          placeholder="Destination Location" 
          value={destLoc} 
          onChange={(e) => setDestLoc(e.target.value)}
          style={{ flex: '1', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <select 
          value={routeType} 
          onChange={(e) => setRouteType(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        >
          <option value="safest">🛡️ Safest Route</option>
          <option value="fastest">⚡ Fastest Route</option>
        </select>
        <button 
          onClick={handleCalculateRoute}
          style={{ padding: '10px 20px', background: '#0d6efd', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Calculate Route
        </button>
      </div>

      <small style={{ color: '#6c757d', display: 'block', marginBottom: '10px' }}>
        💡 <em>Tip: Click anywhere on the map to pin a community safety hazard report!</em>
      </small>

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
        Enter locations, choose route preference, and click "Calculate Route".
      </div>

      {/* Map Element */}
      <div id="map" style={{ height: '520px', width: '100%', borderRadius: '8px' }}></div>
    </div>
  );
}

export default MapPage;
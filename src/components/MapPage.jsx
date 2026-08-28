import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Default center location (Example: New Delhi)
const centerPosition = [28.6139, 77.2090]; 

// Dummy safe route coordinates line
const safeRouteCoords = [
  [28.6139, 77.2090],
  [28.6200, 77.2150],
  [28.6280, 77.2200],
];

export default function MapPage() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>SafeRoute Navigation Map</h2>
      <p>Green line indicates a verified safe, well-lit route.</p>
      
      <div style={{ height: '500px', width: '100%', marginTop: '15px' }}>
        <MapContainer center={centerPosition} zoom={13} style={{ height: '100%', width: '100%' }}>
          {/* OpenStreetMap Tile Layer */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Current Location Marker */}
          <Marker position={centerPosition}>
            <Popup>You are here (Current Location)</Popup>
          </Marker>

          {/* Safe Route Overlay */}
          <Polyline positions={safeRouteCoords} color="green" weight={5} />
        </MapContainer>
      </div>
    </div>
  );
}
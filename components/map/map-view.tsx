'use client';

import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Cameroon center coordinates
const CAMEROON_CENTER: [number, number] = [7.3697, 12.3547];
const DEFAULT_ZOOM = 6;

export default function MapView() {
  return (
    <div className="h-full w-full">
      <MapContainer
        center={CAMEROON_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom={true}
        className="h-full w-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </MapContainer>
    </div>
  );
}

'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { ExternalLink } from 'lucide-react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapView({ lat, lng, title }) {
  if (!lat || !lng) return null;
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white">Location</h2>
        <a href={gmaps} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-500 transition-colors">
          Get Directions <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div style={{ height: 200, borderRadius: 10, overflow: 'hidden' }}>
        <MapContainer
          center={[Number(lat), Number(lng)]}
          zoom={14}
          minZoom={5}
          maxBounds={[[22.5, 59.5], [38.0, 78.0]]}
          maxBoundsViscosity={1.0}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap"
            detectRetina={true}
            updateWhenZooming={false}
            keepBuffer={4}
          />
          <Marker position={[Number(lat), Number(lng)]}>
            {title && <Popup>{title}</Popup>}
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

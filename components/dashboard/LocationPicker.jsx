'use client';

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Loader2 } from 'lucide-react';

const PK_CENTER = [30.3753, 69.3451];
const PK_BOUNDS = [[23.5, 60.5], [37.5, 77.5]];

function FitPakistan() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(PK_BOUNDS, { padding: [0, 0], animate: false });
    map.setMinZoom(map.getZoom());
  }, [map]);
  return null;
}

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { 'Accept-Language': 'en' } }
    );
    const data = await res.json();
    const a = data.address || {};
    const parts = [a.house_number, a.road || a.pedestrian, a.suburb || a.neighbourhood].filter(Boolean);
    return {
      street_address: parts.join(', ') || a.display_name?.split(',')[0] || '',
      city:      a.city || a.town || a.village || a.county || '',
      state:     a.state || '',
      zip_code:  a.postcode || '',
    };
  } catch {
    return null;
  }
}

const [[PK_LAT_MIN, PK_LNG_MIN], [PK_LAT_MAX, PK_LNG_MAX]] = PK_BOUNDS;

function ClickHandler({ onSelect, onOutOfBounds }) {
  useMapEvents({
    click: e => {
      const { lat, lng } = e.latlng;
      if (lat < PK_LAT_MIN || lat > PK_LAT_MAX || lng < PK_LNG_MIN || lng > PK_LNG_MAX) {
        onOutOfBounds();
      } else {
        onSelect(lat, lng);
      }
    },
  });
  return null;
}

export default function LocationPicker({ value, onChange, onGeocode }) {
  const [geocoding, setGeocoding]     = useState(false);
  const [outOfBounds, setOutOfBounds] = useState(false);
  const lat = value?.lat ? Number(value.lat) : null;
  const lng = value?.lng ? Number(value.lng) : null;
  const center = lat && lng ? [lat, lng] : PK_CENTER;

  async function handleSelect(newLat, newLng) {
    onChange({ lat: newLat.toFixed(7), lng: newLng.toFixed(7) });
    if (onGeocode) {
      setGeocoding(true);
      const address = await reverseGeocode(newLat, newLng);
      setGeocoding(false);
      if (address) onGeocode(address);
    }
  }

  return (
    <div className="space-y-2">
      <div style={{ height: 260, borderRadius: 12, overflow: 'hidden', border: '1px solid #e5e7eb' }}>
        <MapContainer
          center={center}
          zoom={lat ? 13 : 6}
          minZoom={6}
          maxBounds={PK_BOUNDS}
          maxBoundsViscosity={1.0}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap"
            detectRetina={true}
            updateWhenZooming={false}
            keepBuffer={4}
          />
          <FitPakistan />
          <ClickHandler
            onSelect={(lat, lng) => { setOutOfBounds(false); handleSelect(lat, lng); }}
            onOutOfBounds={() => { setOutOfBounds(true); setTimeout(() => setOutOfBounds(false), 3000); }}
          />
          {lat && lng && <Marker position={[lat, lng]} />}
        </MapContainer>
      </div>

      <div className="flex items-center justify-between text-xs">
        {geocoding ? (
          <span className="flex items-center gap-1.5 text-indigo-500">
            <Loader2 className="h-3 w-3 animate-spin" /> Detecting address…
          </span>
        ) : lat && lng ? (
          <span className="text-green-600 font-medium">
            📍 {lat.toFixed(6)}, {lng.toFixed(6)}
          </span>
        ) : outOfBounds ? (
          <span className="text-red-500 font-medium">⚠️ Please click within Pakistan only</span>
        ) : (
          <span className="text-gray-400">Click the map to drop a pin & auto-fill address</span>
        )}
        {lat && lng && !geocoding && (
          <button type="button" onClick={() => onChange({ lat: '', lng: '' })}
            className="text-red-500 hover:text-red-700 transition-colors">
            Remove pin
          </button>
        )}
      </div>
    </div>
  );
}

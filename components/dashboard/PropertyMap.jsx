'use client';

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useRouter } from 'next/navigation';
import { Building2 } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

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

const MARKER_COLORS = { For_Rent: '#16a34a', For_Sale: '#dc2626' };
const LEGEND = [
  { color: '#16a34a', label: 'For Rent' },
  { color: '#dc2626', label: 'For Sale' },
];

function makePinIcon(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="40" viewBox="0 0 28 40">
    <filter id="s"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/></filter>
    <path filter="url(#s)" d="M14 0C6.27 0 0 6.27 0 14c0 9.33 14 26 14 26S28 23.33 28 14C28 6.27 21.73 0 14 0z" fill="${color}"/>
    <circle cx="14" cy="14" r="6" fill="white" opacity="0.9"/>
  </svg>`;
  return L.divIcon({ html: svg, className: '', iconSize: [28,40], iconAnchor: [14,40], popupAnchor: [0,-42] });
}

function FlyTo({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 14, { duration: 1 });
  }, [position, map]);
  return null;
}

export default function PropertyMap({ properties = [] }) {
  const router                  = useRouter();
  const [mounted, setMounted]   = useState(false);
  const [flyTo, setFlyTo]       = useState(null);
  const markerRefs              = useRef({});

  useEffect(() => setMounted(true), []);

  if (!mounted) return (
    <div className="rounded-xl bg-gray-100 dark:bg-gray-800 animate-pulse" style={{ height: 580 }} />
  );

  const withCoords = properties.filter(
    p => p.latitude != null && p.longitude != null &&
         !isNaN(Number(p.latitude)) && !isNaN(Number(p.longitude))
  );

  if (withCoords.length === 0) return (
    <div style={{ height: 400 }}
      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
      <Building2 className="h-10 w-10 text-gray-300" />
      <p className="text-sm text-gray-400">No properties with map coordinates yet.</p>
      <p className="text-xs text-gray-300">Set a location pin when creating or editing a property.</p>
    </div>
  );

  function handleListClick(p) {
    setFlyTo([Number(p.latitude), Number(p.longitude)]);
    const ref = markerRefs.current[p.id];
    if (ref) setTimeout(() => ref.openPopup(), 1100);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
      {/* Map */}
      <div className="relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm"
        style={{ height: 580 }}>
        <MapContainer
          center={PK_CENTER} zoom={6} minZoom={6} maxZoom={18}
          maxBounds={PK_BOUNDS} maxBoundsViscosity={1.0}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
            detectRetina={true}
            updateWhenZooming={false}
            keepBuffer={4}
          />
          <FitPakistan />
          <FlyTo position={flyTo} />
          {withCoords.map(p => {
            const img   = p.property_images?.[0]?.image_url;
            const color = MARKER_COLORS[p.listing_type] ?? MARKER_COLORS.For_Rent;
            return (
              <Marker
                key={p.id}
                position={[Number(p.latitude), Number(p.longitude)]}
                icon={makePinIcon(color)}
                ref={el => { if (el) markerRefs.current[p.id] = el; }}
                eventHandlers={{
                  mouseover: e => e.target.openPopup(),
                  mouseout:  e => e.target.closePopup(),
                  click:     () => router.push(`/dashboard/properties/${p.id}`),
                }}
              >
                <Popup closeButton={false} autoPan={false}>
                  <div style={{ minWidth: 170, cursor: 'pointer' }}
                    onClick={() => router.push(`/dashboard/properties/${p.id}`)}>
                    {img && (
                      <img src={img} alt={p.title}
                        style={{ width: '100%', height: 80, objectFit: 'cover', borderRadius: 6, marginBottom: 6 }} />
                    )}
                    <strong style={{ fontSize: 12, display: 'block', lineHeight: 1.3 }}>{p.title}</strong>
                    <p style={{ fontSize: 11, color: '#6b7280', margin: '2px 0' }}>
                      {p.city}{p.state ? `, ${p.state}` : ''}
                    </p>
                    <p style={{ fontSize: 13, color, fontWeight: 700, margin: '3px 0 2px' }}>
                      PKR {Number(p.base_price ?? 0).toLocaleString()}
                    </p>
                    <span style={{ fontSize: 10, background: color, color: '#fff', borderRadius: 4, padding: '1px 6px' }}>
                      {p.listing_type === 'For_Sale' ? 'For Sale' : 'For Rent'}
                    </span>
                    <p style={{ fontSize: 10, color: '#9ca3af', marginTop: 4 }}>Click to view property →</p>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Legend */}
        <div style={{
          position: 'absolute', bottom: 28, left: 12, zIndex: 1000,
          background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(6px)',
          borderRadius: 10, padding: '8px 12px', boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
          border: '1px solid rgba(0,0,0,0.08)',
        }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Map Legend</p>
          {LEGEND.map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
              <svg width="14" height="20" viewBox="0 0 28 40">
                <path d="M14 0C6.27 0 0 6.27 0 14c0 9.33 14 26 14 26S28 23.33 28 14C28 6.27 21.73 0 14 0z" fill={color}/>
                <circle cx="14" cy="14" r="6" fill="white" opacity="0.9"/>
              </svg>
              <span style={{ fontSize: 11, color: '#374151', fontWeight: 500 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scrollable property list */}
      <div className="space-y-2 overflow-y-auto pr-1" style={{ maxHeight: 580 }}>
        <p className="text-xs text-gray-400 font-medium pb-1">
          {withCoords.length} propert{withCoords.length === 1 ? 'y' : 'ies'} with location
        </p>
        {withCoords.map(p => {
          const img = p.property_images?.[0]?.image_url;
          return (
            <div key={p.id}
              onClick={() => handleListClick(p)}
              className="flex gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-sm cursor-pointer transition-all">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0">
                {img
                  ? <img src={img} alt={p.title} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center">
                      <Building2 className="h-5 w-5 text-gray-300" />
                    </div>
                }
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{p.title}</p>
                <p className="text-xs text-gray-400 truncate">{p.city}{p.state ? `, ${p.state}` : ''}</p>
                <p className="text-sm font-bold text-indigo-600 mt-0.5">
                  PKR {Number(p.base_price ?? p.price ?? 0).toLocaleString()}
                </p>
                <span className="text-[10px] text-gray-400">{p.status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

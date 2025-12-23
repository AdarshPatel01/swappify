import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { defaultZoom, tileLayerUrl, tileLayerAttribution } from '../config/maps';

// Fix for default marker icon in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function ItemMapModal({ isOpen, onClose, item }) {
  if (!isOpen) return null;

  const itemLocation = item?.location;
  if (!itemLocation || !itemLocation.lat || !itemLocation.lng) {
    return null;
  }

  const position = [itemLocation.lat, itemLocation.lng];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 animate-scale-in border border-purple-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{item.name}</h3>
            <p className="text-sm text-gray-600 flex items-center gap-1">
              <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {itemLocation.address || 'Unknown location'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Map */}
        <div className="bg-gray-100 rounded-xl overflow-hidden shadow-inner mb-4" style={{ height: '400px' }}>
          <MapContainer
            center={position}
            zoom={defaultZoom + 1}
            style={{ height: '100%', width: '100%', borderRadius: '0.75rem' }}
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution={tileLayerAttribution}
              url={tileLayerUrl}
            />
            <Marker position={position} />
          </MapContainer>
        </div>

        {/* Coordinates */}
        <div className="bg-gradient-to-r from-purple-50 to-teal-50 rounded-xl p-3 border border-purple-100">
          <p className="text-xs text-gray-600 mb-1">Coordinates</p>
          <p className="text-sm font-mono text-gray-800">
            {itemLocation.lat.toFixed(6)}, {itemLocation.lng.toFixed(6)}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-4 bg-gradient-to-r from-purple-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-teal-700 transition-all duration-200"
        >
          Close
        </button>
      </div>
    </div>
  );
}

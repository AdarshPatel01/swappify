import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { defaultCenter, defaultZoom, tileLayerUrl, tileLayerAttribution, getAddressFromCoords } from '../config/maps';
import { useLocation } from '../contexts/LocationContext';

// Fix for default marker icon in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map clicks
function MapClickHandler({ onLocationSelect }) {
  const map = useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng);
    },
  });
  return null;
}

export default function LocationPicker({ onLocationSelect, initialLocation }) {
  const { userLocation, requestLocation } = useLocation();
  const [markerPosition, setMarkerPosition] = useState(
    initialLocation ? [initialLocation.lat, initialLocation.lng] : null
  );
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [address, setAddress] = useState('');
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const markerRef = useRef(null);

  // Request location on mount
  useEffect(() => {
    if (!initialLocation) {
      requestLocation()
        .then((location) => {
          const pos = [location.lat, location.lng];
          setMarkerPosition(pos);
          setMapCenter(pos);
          fetchAddress(location.lat, location.lng);
        })
        .catch(() => {
          setPermissionDenied(true);
        });
    } else {
      const pos = [initialLocation.lat, initialLocation.lng];
      setMarkerPosition(pos);
      setMapCenter(pos);
      fetchAddress(initialLocation.lat, initialLocation.lng);
    }
  }, []);

  // Fetch address from coordinates
  const fetchAddress = async (lat, lng) => {
    setIsLoadingAddress(true);
    const addressData = await getAddressFromCoords(lat, lng);
    setAddress(addressData.short);
    setIsLoadingAddress(false);
    
    if (onLocationSelect) {
      onLocationSelect({
        lat,
        lng,
        address: addressData.short,
        fullAddress: addressData.formatted,
      });
    }
  };

  // Handle map click
  const handleMapClick = (latlng) => {
    const lat = latlng.lat;
    const lng = latlng.lng;
    const newPosition = [lat, lng];
    setMarkerPosition(newPosition);
    fetchAddress(lat, lng);
  };

  // Handle marker drag
  const handleMarkerDrag = (event) => {
    const marker = event.target;
    const position = marker.getLatLng();
    const newPosition = [position.lat, position.lng];
    setMarkerPosition(newPosition);
    fetchAddress(position.lat, position.lng);
  };

  // Handle retry location
  const handleRetryLocation = () => {
    setPermissionDenied(false);
    requestLocation()
      .then((location) => {
        const pos = [location.lat, location.lng];
        setMarkerPosition(pos);
        setMapCenter(pos);
        fetchAddress(location.lat, location.lng);
      })
      .catch(() => {
        setPermissionDenied(true);
      });
  };

  if (permissionDenied) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start gap-3 mb-4">
          <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <div className="flex-1">
            <h3 className="font-semibold text-yellow-900 mb-1">Location Required</h3>
            <p className="text-sm text-yellow-800 mb-3">
              Swappify needs your location to help users find items near them and ensure safe swaps.
            </p>
            <button
              onClick={handleRetryLocation}
              className="bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-700 transition-colors"
            >
              Allow Location Access
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-purple-100" style={{ height: '300px' }}>
        <MapContainer
          center={mapCenter}
          zoom={defaultZoom}
          style={{ height: '100%', width: '100%', borderRadius: '0.75rem' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution={tileLayerAttribution}
            url={tileLayerUrl}
          />
          <MapClickHandler onLocationSelect={handleMapClick} />
          {markerPosition && (
            <Marker
              position={markerPosition}
              draggable={true}
              eventHandlers={{
                dragend: handleMarkerDrag,
              }}
              ref={markerRef}
            />
          )}
        </MapContainer>
      </div>

      {/* Address Display */}
      <div className="bg-gradient-to-r from-purple-50 to-teal-50 rounded-xl p-4 border border-purple-100">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <div className="flex-1">
            <p className="text-xs text-gray-600 mb-1">Item Location</p>
            {isLoadingAddress ? (
              <p className="text-sm text-gray-500">Loading address...</p>
            ) : (
              <p className="text-sm font-semibold text-gray-800">{address || 'Unknown location'}</p>
            )}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
        <p className="text-xs text-blue-800 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span>Click on the map or drag the marker to adjust the item's location</span>
        </p>
      </div>
    </div>
  );
}

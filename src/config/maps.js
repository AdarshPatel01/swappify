// OpenStreetMap Configuration
// FREE - No API key required!

export const defaultCenter = [28.6139, 77.2090]; // [lat, lng] - Delhi, India (default)

export const defaultZoom = 13;

// OpenStreetMap tile layer URL
export const tileLayerUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

export const tileLayerAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

// Geocoding using Nominatim (OpenStreetMap's free geocoding service)
export const getAddressFromCoords = async (lat, lng) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'Swappify/1.0' // Required by Nominatim
        }
      }
    );
    const data = await response.json();
    
    if (data && data.address) {
      const address = data.address;
      const city = address.city || address.town || address.village || address.county || 'Unknown';
      const area = address.suburb || address.neighbourhood || address.hamlet || city;
      const state = address.state || '';
      
      return {
        formatted: data.display_name || 'Unknown location',
        city: city,
        area: area,
        short: state ? `${area}, ${city}, ${state}` : `${area}, ${city}`,
      };
    }
    
    return {
      formatted: 'Unknown location',
      city: 'Unknown',
      area: 'Unknown',
      short: 'Unknown location',
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    return {
      formatted: 'Unknown location',
      city: 'Unknown',
      area: 'Unknown',
      short: 'Unknown location',
    };
  }
};

// utils/Constants.js se export karke access karein ya .env file use karein
import { GOOGLE_MAPS_API_KEY } from '../../utils/Constants';
export const getAddressFromCoords = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`,
    );

    const json = await res.json();

    console.log('FULL RESPONSE:', json);

    if (json.status === 'OK' && json.results.length > 0) {
      return json.results[0].formatted_address;
    } else {
      console.log('Geocoding failed:', json.status);
      return null;
    }
  } catch (error) {
    console.log('ERROR:', error);
    return null;
  }
};

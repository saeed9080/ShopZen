export const getAddressFromCoords = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyCHxBDFVN6gM7dMBo-OfK5_tK4Z527zidQ`,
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

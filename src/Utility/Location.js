export async function getCoordsFromAddress(address) {
  // This is your "Geocoder" equivalent
  const urlAddress = encodeURIComponent(address);
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${urlAddress}`);

  if (!response.ok) {
    throw new Error('Failed to fetch address. Please try again!');
  }

  const data = await response.json();

  if (!data || data.length === 0) {
    throw new Error('Could not find that specific address!');
  }

  console.log(data);
  console.log(data[0]);

  // It contains .lat, .lon, .display_name, .boundingbox, etc.
  const coordinates = data[0];
  return coordinates;
}

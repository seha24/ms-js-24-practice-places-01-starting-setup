import L from 'leaflet';

// Fix for missing marker icons when using Webpack
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const redIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export class Map {
  constructor(coords) {
    // this.coordinates = coords;
    this.marker = null;
    this.render(coords);
  }

  render(coordinates) {
    if (typeof L === 'undefined') {
      alert('Could not load Leaflet maps library - please try again later!');
      return;
    }

    // Clear the fallback text before rendering
    document.getElementById('map').innerHTML = '';

    // Save the map instance to the class so we can move it later
    this.map = L.map('map').setView([coordinates.lat, coordinates.lng], 13);

    // ADD THIS LINE - The "Skin" of the map
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.map);

    // L.marker([coordinates.lat, coordinates.lng]).addTo(this.map);
    // L.marker([coordinates.lat, coordinates.lng]).addTo(this.map).bindPopup('A pretty CSS3 popup.<br> Easily customizable.').openPopup();

    // Save the marker to this.marker instead of just adding it to the map
    this.marker = L.marker([coordinates.lat, coordinates.lng], { icon: redIcon }).addTo(this.map);
  }

  // Add this method to handle updates
  update(coordinates) {
    this.map.setView([coordinates.lat, coordinates.lng], 13);

    if (this.marker) {
      // Move the existing marker instead of creating a new one!
      this.marker.setLatLng([coordinates.lat, coordinates.lng]);
    } else {
      // This is a safety check in case the marker wasn't created yet
      this.marker = L.marker([coordinates.lat, coordinates.lng], { icon: redIcon }).addTo(this.map);
    }
  }
}

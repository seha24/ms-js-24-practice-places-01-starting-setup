import { Modal } from './UI/Modal.js';
import { Map } from './UI/Map.js';
import L from 'leaflet';
import { getCoordsFromAddress } from './Utility/location.js';

// Fix for missing marker icons when using Webpack
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

class PlaceFinder {
  constructor() {
    const addressForm = document.querySelector('form');
    const locateUserBtn = document.getElementById('locate-btn');

    locateUserBtn.addEventListener('click', this.locateUserHandler.bind(this));
    addressForm.addEventListener('submit', this.findAddressHandler.bind(this));
  }

  selectPlace(coordinates) {
    if (this.map) {
      this.map.update(coordinates); // Use the new update method
    } else {
      this.map = new Map(coordinates);
    }
  }

  locateUserHandler() {
    if (!navigator.geolocation) {
      alert('Location feature is not available in your browser — please use a more modern browser or manually enter an address');
      return;
    }

    const modal = new Modal('loading-modal-content', 'Loading location — please wait!');
    modal.show();

    navigator.geolocation.getCurrentPosition(
      (successResult) => {
        modal.hide();
        // console.log(successResult);

        const coordinates = {
          lat: successResult.coords.latitude,
          lng: successResult.coords.longitude,
        };

        console.log(coordinates);
        this.selectPlace(coordinates);
      },
      (error) => {
        modal.hide();
        alert('Could not locate you unfortunately... Please enter an address manually!');
      },
    );
  }

  async findAddressHandler(event) {
    event.preventDefault();
    const address = event.target.querySelector('input').value;
    if (!address || address.trim().length === 0) {
      alert('Invalid address entered — please try again!');
      return;
    }

    const modal = new Modal('loading-modal-content', 'Loading location — please wait!');
    modal.show();

    try {
      const dataBundle = await getCoordsFromAddress(address);

      // Now you extract the specific pieces:
      const coordinates = {
        lat: +dataBundle.lat,
        lng: +dataBundle.lon,
      };

      modal.hide();

      // ADD THIS HERE:
      // It replaces the user's typed text with the official name from the API
      event.target.querySelector('input').value = dataBundle.display_name;

      this.selectPlace(coordinates);
    } catch (err) {
      modal.hide();
      alert(err.message);
    }
  }
}

const placeFinder = new PlaceFinder();

import React, { useReducer, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useAddress } from '../context/AddressContext';
import { useDebounce } from '../hooks/useDebounce';
import { searchLocations, reverseGeocode } from '../api/nominatimApi';
import SearchResults from '../components/SearchResults'; // Assuming this component exists
import '../styles/location.css';

// Fix for default marker icon issue with bundlers like Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const initialState = {
  searchQuery: '',
  searchResults: [],
  selectedLocation: null,
  isSearching: false,
  hasSearched: false,
  error: null,
  isReverseGeocoding: false,
  isLoading: true, // Add loading state for initial location fetch
};

function locationReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload, hasSearched: !!action.payload };
    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload, isSearching: false };
    case 'SEARCH_START':
      return { ...state, isSearching: true, error: null };
    case 'SEARCH_FAILURE':
      return { ...state, isSearching: false, error: action.payload };
    case 'SET_SELECTED_LOCATION':
      return { ...state, selectedLocation: action.payload, searchResults: [], hasSearched: false };
    case 'REVERSE_GEOCODE_START':
      return { ...state, isReverseGeocoding: true };
    case 'REVERSE_GEOCODE_SUCCESS':
      return { ...state, searchQuery: action.payload, isReverseGeocoding: false };
    case 'REVERSE_GEOCODE_FAILURE':
      return { ...state, isReverseGeocoding: false, error: action.payload };
    case 'CLEAR_SEARCH':
      return { ...state, searchQuery: '', searchResults: [], hasSearched: false };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'INITIAL_LOCATION_SUCCESS':
      return { ...state, selectedLocation: action.payload, isLoading: false, error: null };
    case 'INITIAL_LOCATION_FAILURE':
      return { ...state, selectedLocation: action.payload.fallback, isLoading: false, error: action.payload.error };
    default:
      return state;
  }
}

function LocationMarker({ location, setLocation }) {
  const map = useMap();

  // This effect runs when the user selects a location from search results,
  // flying the map to the new location.
  useEffect(() => {
    if (location) {
      map.flyTo(location, 16); // Zoom in to a more detailed view on selection
    }
  }, [location, map]);

  // This handles clicks directly on the map.
  useMapEvents({
    click(e) {
      setLocation(e.latlng);
    },
  });

  return location === null ? null : <Marker position={location}></Marker>;
}

function Location() {
  const [state, dispatch] = useReducer(locationReducer, initialState);
  const {
    searchQuery,
    searchResults,
    selectedLocation,
    isSearching,
    hasSearched,
    error,
    isReverseGeocoding,
    isLoading,
  } = state;

  const navigate = useNavigate();
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const { setDeliveryLocation } = useAddress();

  // Effect to get user's current location on initial load
  useEffect(() => {
    const defaultLocation = { lat: 28.6139, lng: 77.2090 };
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        dispatch({ type: 'INITIAL_LOCATION_SUCCESS', payload: { lat: latitude, lng: longitude } });
      },
      (error) => {
        console.error("Error getting user location:", error);
        // Fallback to default location if user denies permission or an error occurs
        dispatch({
          type: 'INITIAL_LOCATION_FAILURE',
          payload: { fallback: defaultLocation, error: "Could not get your location. Please search manually or enable location services." }
        });
      }
    );
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    if (debouncedSearchQuery.trim() === '') {
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] });
      return;
    }

    // If we are in the process of reverse geocoding, don't trigger a new search.
    if (isReverseGeocoding) {
      return;
    }

    const performSearch = async () => {
      dispatch({ type: 'SEARCH_START' });
      try {
        const data = await searchLocations(debouncedSearchQuery);
        dispatch({ type: 'SET_SEARCH_RESULTS', payload: data });
      } catch {
        dispatch({ type: 'SEARCH_FAILURE', payload: 'Location search failed.' });
      }
    };

    performSearch();
  }, [debouncedSearchQuery, isReverseGeocoding]);

  // This effect performs reverse geocoding whenever the selected location changes.
  useEffect(() => {
    if (!selectedLocation) return;

    const performReverseGeocode = async () => {
      dispatch({ type: 'REVERSE_GEOCODE_START' });
      try {
        const data = await reverseGeocode(selectedLocation);
        if (data && data.display_name) {
          dispatch({ type: 'REVERSE_GEOCODE_SUCCESS', payload: data.display_name });
        }
      } catch {
        dispatch({ type: 'REVERSE_GEOCODE_FAILURE', payload: 'Failed to get address for the selected location.' });
      }
    };
    performReverseGeocode();
  }, [selectedLocation]);

  const handleConfirmLocation = () => {
    if (selectedLocation) {
      setDeliveryLocation(selectedLocation);
      navigate('/');
    }
  };

  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      const newLocation = { lat: latitude, lng: longitude };
      dispatch({ type: 'SET_SELECTED_LOCATION', payload: newLocation });
    });
  };

  const handleSelectResult = (result) => {
    const newLocation = { lat: parseFloat(result.lat), lng: parseFloat(result.lon) };
    dispatch({ type: 'SET_SELECTED_LOCATION', payload: newLocation });
  };

  const handleClearSearch = () => {
    dispatch({ type: 'CLEAR_SEARCH' });
  };

  return (
    <div className="locationPage">
      <div className="location-controls">
        <div className="search-input-container" role="combobox" aria-expanded={searchResults.length > 0 || isSearching} aria-haspopup="listbox">
          <input
            type="text"
            className="location-search-input"
            placeholder="Search for area, street name..."
            value={searchQuery}
            onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
            aria-autocomplete="list"
            aria-controls="search-results-list"
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={handleClearSearch}>&times;</button>
          )}
        </div>
        {error && <p className="location-error-message">{error}</p>}
        <SearchResults
          id="search-results-list"
          results={searchResults}
          isLoading={isSearching}
          hasSearched={hasSearched}
          onSelectResult={handleSelectResult}
          onClear={() => dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] })}
        />
        <button className="locationBtn" onClick={handleUseCurrentLocation}>Use Current Location</button>
      </div>

      {isLoading ? (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>Finding your location...</p>
        </div>
      ) : (
        <MapContainer center={selectedLocation} zoom={13} className="map-container">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker
            location={selectedLocation}
            setLocation={(location) => dispatch({ type: 'SET_SELECTED_LOCATION', payload: location })}
          />
        </MapContainer>
      )}

      {!isLoading && selectedLocation && (
        <div className="location-confirm-card">
          <h3>Confirm your location</h3>
          <p className="location-confirm-address">
            {isReverseGeocoding ? 'Locating...' : (searchQuery || 'Address not found')}
          </p>
          <button className="confirm-location-btn" onClick={handleConfirmLocation} disabled={isReverseGeocoding || !searchQuery}>
            {isReverseGeocoding ? '...' : 'Confirm'}
          </button>
        </div>
      )}
    </div>
  );
}

export default Location;

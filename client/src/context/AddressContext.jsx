import React, { createContext, useContext, useState, useEffect } from 'react';

const AddressContext = createContext();

export function useAddress() {
  return useContext(AddressContext);
}

const LOCATION_STORAGE_KEY = 'quickmart_location';
const RADIUS_STORAGE_KEY = 'quickmart_radius';

function initializeState() {
  try {
    const storedLocation = localStorage.getItem(LOCATION_STORAGE_KEY);
    return storedLocation ? JSON.parse(storedLocation) : null;
  } catch (error) {
    console.error('Error reading location from localStorage', error);
    return null;
  }
}

function initializeRadius() {
  try {
    const storedRadius = localStorage.getItem(RADIUS_STORAGE_KEY);
    // Default to 5 if not found or invalid
    return storedRadius ? JSON.parse(storedRadius) : 5;
  } catch (error) {
    console.error('Error reading radius from localStorage', error);
    return 5;
  }
}

export function AddressProvider({ children }) {
  const [deliveryLocation, setDeliveryLocation] = useState(initializeState);
  const [deliveryRadius, setDeliveryRadius] = useState(initializeRadius);

  useEffect(() => {
    try {
      localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(deliveryLocation));
      localStorage.setItem(RADIUS_STORAGE_KEY, JSON.stringify(deliveryRadius));
    } catch (error) {
      console.error('Error saving location to localStorage', error);
    }
  }, [deliveryLocation, deliveryRadius]);

  const value = {
    deliveryLocation, setDeliveryLocation,
    deliveryRadius, setDeliveryRadius
  };

  return <AddressContext.Provider value={value}>{children}</AddressContext.Provider>;
}
import React, { createContext, useState, useContext } from 'react';

const LocationContext = createContext();

export const useLocation = () => {
  return useContext(LocationContext);
};

export const LocationProvider = ({ children }) => {
  const [deliveryLocation, setDeliveryLocation] = useState(null);
  const [deliveryRadius, setDeliveryRadius] = useState(10); // Default radius in km

  const value = {
    deliveryLocation,
    setDeliveryLocation,
    deliveryRadius,
    setDeliveryRadius,
  };

  return (
    <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
  );
};
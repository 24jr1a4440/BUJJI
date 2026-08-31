import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState('');
  const [notificationType, setNotificationType] = useState('success');
  const [timeoutId, setTimeoutId] = useState(null);

  const showNotification = useCallback((message, type = 'success', duration = 3000) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    setNotification(message);
    setNotificationType(type);
    const newTimeoutId = setTimeout(() => setNotification(''), duration);
    setTimeoutId(newTimeoutId);
  }, [timeoutId]);

  const value = { notification, notificationType, showNotification };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};

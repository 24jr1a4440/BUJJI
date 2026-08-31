import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Notification.css';

const notificationIcons = {
  success: '✅',
  remove: '🗑️',
  error: '❌', // A more general error icon
};

const Notification = ({ message, type = 'success' }) => {
  const icon = notificationIcons[type] || '🔔'; // Default icon

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className={`notification ${type}`}
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          // The following properties are important for accessibility
          role="alert"
          aria-live="assertive"
        >
          <span className="notification-icon" aria-hidden="true">
            {icon}
          </span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
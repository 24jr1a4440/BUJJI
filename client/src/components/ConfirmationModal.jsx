import React from 'react';
import '../styles/ConfirmationModal.css';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, isLoading = false }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="modal-actions">
          <button onClick={onConfirm} className="confirm-btn" disabled={isLoading} >
            {isLoading ? 'Deleting...' : 'Delete' }
          </button>
          <button onClick={onClose} className="cancel-btn" disabled={isLoading} >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
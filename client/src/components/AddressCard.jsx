import React from "react";

function AddressCard({ address, onEdit, onDelete }) {
  return (
    <div className="address-card">
      <h3>{address.label}</h3>
      <p>{address.line1}</p>
      <p>{address.line2}</p>
      <p>{address.city}, {address.state} {address.zip}</p>
      <div className="address-actions">
        <button onClick={() => onEdit(address)}>Edit</button>
        <button onClick={() => onDelete(address._id)}>Delete</button>
      </div>
    </div>
  );
}

export default AddressCard;

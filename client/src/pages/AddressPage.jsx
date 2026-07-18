import { useState } from "react";
import { useAddress } from "../context/AddressContext";
import AddressForm from "../components/AddressForm";
import AddressCard from "../components/AddressCard";
import useCurrentLocation from "../hooks/useCurrentLocation";
import MapView from "../components/MapView";

function AddressPage() {
  const { addresses, loading, error, addAddress, editAddress, removeAddress } = useAddress();
  const [editing, setEditing] = useState(null);
  const { location, error: locationError } = useCurrentLocation();

  const handleSubmit = async (data) => {
    if (editing) {
      await editAddress(editing._id, data);
      setEditing(null);
    } else {
      await addAddress(data);
    }
  };

  return (
    <div className="address-page">
      <div className="address-header">
        <h1>Saved Addresses</h1>
      </div>

      <div className="address-grid">
        <section className="address-list">
          {loading && <p>Loading addresses…</p>}
          {error && <p className="error">{error}</p>}
          {addresses.map((address) => (
            <AddressCard
              key={address._id}
              address={address}
              onEdit={(addr) => setEditing(addr)}
              onDelete={removeAddress}
            />
          ))}
        </section>

        <section className="address-form-panel">
          <AddressForm initialData={editing || {}} onSubmit={handleSubmit} />
        </section>
      </div>

      <section className="map-section">
        <h2>Your Current Location</h2>
        {locationError && <p className="error">{locationError}</p>}
        {location ? <MapView location={location} /> : <p>Fetching location…</p>}
      </section>
    </div>
  );
}

export default AddressPage;

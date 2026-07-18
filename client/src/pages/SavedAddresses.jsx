import { useAddress } from "../context/AddressContext";
import AddressCard from "../components/AddressCard";

function SavedAddresses() {
  const { addresses, loading, error, removeAddress } = useAddress();

  return (
    <div className="saved-addresses">
      <h1>Your Addresses</h1>

      {loading && <p>Loading addresses…</p>}
      {error && <p className="error">{error}</p>}

      <div className="saved-address-list">
        {addresses.map((address) => (
          <AddressCard key={address._id} address={address} onDelete={removeAddress} />
        ))}
      </div>
    </div>
  );
}

export default SavedAddresses;

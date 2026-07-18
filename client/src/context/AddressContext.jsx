import { createContext, useContext, useEffect, useState } from "react";
import { loadAddresses, createAddress, updateAddress, deleteAddress } from "../api/addressApi";

const AddressContext = createContext();

export function AddressProvider({ children }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadAddresses() {
      try {
        const result = await fetchAddresses();
        setAddresses(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadAddresses();
  }, []);

  const addAddress = async (address) => {
    const created = await createAddress(address);
    setAddresses((prev) => [...prev, created]);
  };

  const editAddress = async (id, address) => {
    const updated = await updateAddress(id, address);
    setAddresses((prev) => prev.map((item) => (item._id === id ? updated : item)));
  };

  const removeAddress = async (id) => {
    await deleteAddress(id);
    setAddresses((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        loading,
        error,
        addAddress,
        editAddress,
        removeAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
}

export const useAddress = () => useContext(AddressContext);

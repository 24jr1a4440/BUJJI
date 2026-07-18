import { useState } from "react";

function AddressForm({ initialData = {}, onSubmit }) {
  const [label, setLabel] = useState(initialData.label || "Home");
  const [line1, setLine1] = useState(initialData.line1 || "");
  const [line2, setLine2] = useState(initialData.line2 || "");
  const [city, setCity] = useState(initialData.city || "");
  const [state, setState] = useState(initialData.state || "");
  const [zip, setZip] = useState(initialData.zip || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ label, line1, line2, city, state, zip });
  };

  return (
    <form className="address-form" onSubmit={handleSubmit}>
      <label>
        Label
        <input value={label} onChange={(e) => setLabel(e.target.value)} required />
      </label>

      <label>
        Address Line 1
        <input value={line1} onChange={(e) => setLine1(e.target.value)} required />
      </label>

      <label>
        Address Line 2
        <input value={line2} onChange={(e) => setLine2(e.target.value)} />
      </label>

      <label>
        City
        <input value={city} onChange={(e) => setCity(e.target.value)} required />
      </label>

      <label>
        State
        <input value={state} onChange={(e) => setState(e.target.value)} required />
      </label>

      <label>
        ZIP Code
        <input value={zip} onChange={(e) => setZip(e.target.value)} required />
      </label>

      <button type="submit">Save Address</button>
    </form>
  );
}

export default AddressForm;

import { useNavigate } from "react-router-dom";
import "../styles/location.css";

function Location() {
  const navigate = useNavigate();

  return (
    <div className="locationPage">

      <div className="locationCard">

        <h1>📍 Select Delivery Location</h1>

        <p>
          We need your location to show nearby grocery stores and estimate delivery time.
        </p>

        <button
          className="locationBtn"
          onClick={() => navigate("/home")}
        >
          Use Current Location
        </button>

        <button className="manualBtn">
          Enter Address Manually
        </button>

      </div>

    </div>
  );
}

export default Location;

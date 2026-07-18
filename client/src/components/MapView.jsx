import { useEffect, useRef } from "react";

function MapView({ location }) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!location || !window.google) return;

    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: location.latitude, lng: location.longitude },
      zoom: 14,
    });

    new window.google.maps.Marker({
      position: { lat: location.latitude, lng: location.longitude },
      map,
    });
  }, [location]);

  return <div ref={mapRef} className="map-view" style={{ height: "300px", width: "100%" }} />;
}

export default MapView;

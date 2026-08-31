import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../components/Banner";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../context/AuthContext";
import { useAddress } from "../context/AddressContext.jsx";
import { reverseGeocode } from "../api/googleMapsApi";
import { getDistanceFromLatLonInKm } from "../styles/distance";
import "../styles/home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [displayAddress, setDisplayAddress] = useState("Set your location");
  const [sortBy, setSortBy] = useState("name");
  const { currentUser, logout } = useAuth();
  const { deliveryLocation, deliveryRadius, setDeliveryRadius } = useAddress();
  const navigate = useNavigate();

  useEffect(() => {
    if (deliveryLocation) {
      const fetchAddress = async () => {
        const address = await reverseGeocode(
          deliveryLocation.lat,
          deliveryLocation.lng
        );
        setDisplayAddress(address);
      };
      fetchAddress();
    }
  }, [deliveryLocation]);

  const filteredProducts = useMemo(() => {
    let products = productsData;

    // 1. Filter by location
    if (deliveryLocation) {
      console.log(`User's delivery location: Lat ${deliveryLocation.lat}, Lng ${deliveryLocation.lng}`);
      console.log(`Current delivery radius: ${deliveryRadius} km`);
      const productsInRadius = products.filter((item) => {
        if (!item.location) {
          console.log(`Product "${item.name}" has no location data. Skipping.`);
          return false;
        }
        const distance = getDistanceFromLatLonInKm(
          deliveryLocation.lat,
          deliveryLocation.lng,
          item.location.lat,
          item.location.lng
        );
        console.log(`- Product "${item.name}" (Lat ${item.location.lat}, Lng ${item.location.lng}): Distance ${distance.toFixed(2)} km`);
        return distance <= deliveryRadius;
      });
      products = productsInRadius;
    } else {
      console.log("No delivery location set. Showing all products (if no other filters apply).");
    }

    // 2. Filter by search query
    if (debouncedSearchQuery) {
      products = products.filter((item) =>
        item.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      );
    }

    // 3. Sort the results
    return [...products].sort((a, b) => {
      if (sortBy === "price-asc") {
        return a.price - b.price;
      }
      if (sortBy === "price-desc") {
        return b.price - a.price;
      }
      return a.name.localeCompare(b.name);
    });
  }, [debouncedSearchQuery, deliveryLocation, deliveryRadius, sortBy]);

  const areProductsInArea = !deliveryLocation || filteredProducts.length > 0;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <div className="home">
      <header className="header">
        <div className="header-left">
          <div className="location-info" onClick={() => navigate("/location")}>
            <span className="location-icon">📍</span>
            <span className="location-text">{displayAddress}</span>
          </div>
          <div className="radius-control">
            <label htmlFor="radius-slider">Radius: {deliveryRadius} km</label>
            <input
              type="range"
              id="radius-slider"
              min="1"
              max="25"
              value={deliveryRadius}
              onChange={(e) => setDeliveryRadius(Number(e.target.value))}
            />
          </div>
          <div className="userInfo">
            {currentUser?.photoURL && (
              <img
                src={currentUser.photoURL}
                alt="Profile"
                className="profilePic"
              />
            )}
            <h2>Hi, {currentUser?.displayName || "User"}</h2>
          </div>
        </div>
        <button onClick={handleLogout} className="logoutButton">
          Logout
        </button>
      </header>

      <div className="search">
        <input
          placeholder="Search groceries..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Banner />

      <Categories />
      <div className="products-header">
        <h2 className="title">Popular Products</h2>
        <div className="sort-control">
          <label htmlFor="sort-by">Sort by:</label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
      <div className="productGrid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))
        ) : (
          <div className="no-products-message">
            {areProductsInArea ? (
              <p>No products found matching your search or category selection.</p>
            ) : (
              <p>
                Sorry, no products are available in your selected area. Try
                increasing the radius or changing your location.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;

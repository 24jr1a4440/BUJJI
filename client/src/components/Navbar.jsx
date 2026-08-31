import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "../styles/Navbar.css";

function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        Home
      </NavLink>
      <NavLink to="/location" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        Location
      </NavLink>
      <NavLink to="/wishlist" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        Wishlist {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
      </NavLink>
      <NavLink to="/orders" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        Orders
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        Cart {totalCartItems > 0 && <span className="badge">{totalCartItems}</span>}
      </NavLink>
    </nav>
  );
}

export default Navbar;
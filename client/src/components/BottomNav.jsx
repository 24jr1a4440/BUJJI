import { FaHome, FaSearch, FaShoppingCart, FaBox, FaUser } from "react-icons/fa";

function BottomNav({ cartCount, onCartClick }) {
  return (
    <nav className="bottomNav">
      <FaHome />
      <FaSearch />
      <div onClick={onCartClick} style={{ position: "relative", cursor: "pointer" }}>
        <FaShoppingCart />
        <span
          style={{
            position: "absolute",
            top: "-10px",
            right: "-10px",
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "12px"
          }}
        >
          {cartCount}
        </span>
      </div>
      <FaBox />
      <FaUser />
    </nav>
  );
}

export default BottomNav;

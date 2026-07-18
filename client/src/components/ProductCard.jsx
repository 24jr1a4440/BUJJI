import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }){

const navigate = useNavigate();
const { addToCart } = useCart();
const { addWishlist } = useWishlist();

return(

<div className="productCard">

<img
src={product.image}
alt={product.name}
onClick={() => navigate(`/product/${product.id}`)}
/>

<FaHeart
    className="heart"
    onClick={() => addWishlist(product)}
/>

<h3>{product.name}</h3>

<p>₹{product.price}</p>

<button
onClick={()=>addToCart(product)}
>

ADD

</button>

</div>

);

}

export default ProductCard;

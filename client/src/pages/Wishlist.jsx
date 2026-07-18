import { useWishlist } from "../context/WishlistContext";
import "../styles/Wishlist.css";

function Wishlist() {

    const { wishlist } = useWishlist();

    return (

        <div>

            <h1>My Wishlist</h1>

            {

                wishlist.map(item => (

                    <div key={item.id}>

                        <img
                            src={item.image}
                            width="120"
                        />

                        <h3>{item.name}</h3>

                        <p>₹{item.price}</p>

                    </div>

                ))

            }

        </div>

    );

}

export default Wishlist;

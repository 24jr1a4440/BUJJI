import { useParams } from "react-router-dom";
import products from "../data/products";
import { useState } from "react";
import "../styles/ProductDetails.css";

function ProductDetails() {

    const { id } = useParams();

    const product = products.find(
        item => item.id === Number(id)
    );

    const [qty, setQty] = useState(1);

    return (

        <div className="details">

            <img
                src={product.image}
                alt={product.name}
            />

            <h1>{product.name}</h1>

            <h2>₹{product.price}</h2>

            <div className="qty">

                <button
                    onClick={() => qty > 1 && setQty(qty - 1)}
                >
                    -
                </button>

                <span>{qty}</span>

                <button
                    onClick={() => setQty(qty + 1)}
                >
                    +
                </button>

            </div>

            <button className="buyBtn">

                Add To Cart

            </button>

        </div>

    );

}

export default ProductDetails;

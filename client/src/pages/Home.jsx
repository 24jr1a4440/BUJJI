import Banner from "../components/Banner";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "../styles/home.css";

function Home(){

return(

<div className="home">

<header className="header">

<h2>Deliver in 10 Minutes</h2>

<p>📍 Vijayawada</p>

</header>

<div className="search">

<input
placeholder="Search groceries..."
/>

</div>

<Banner/>

<Categories/>

<h2 className="title">

Popular Products

</h2>

<div className="productGrid">

{products.map((item)=>(

<ProductCard
key={item.id}
product={item}
/>

))}

</div>

</div>

);

}

export default Home;

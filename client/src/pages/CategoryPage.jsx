import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products';
import '../styles/home.css'; // Reusing home styles for product grid

function CategoryPage() {
  const { categoryName } = useParams();
  const products = productsData.filter(p => p.category === categoryName);

  return (
    <div className="home">
      <h2 className="title">{categoryName}</h2>
      <div className="productGrid">
        {products.length > 0 ? (
          products.map(item => <ProductCard key={item.id} product={item} />)
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;

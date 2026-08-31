import { useNavigate } from 'react-router-dom';
import categories from "../data/categories";

function Categories() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${categoryName}`);
  };

  return (
    <>
      <h2 className="title">Shop by Category</h2>
      <div className="categoryGrid">
        {categories.map((item) => (
          <div
            className="categoryCard"
            key={item.id}
            onClick={() => handleCategoryClick(item.name)}
          >
            <div className="emoji">{item.image}</div>
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Categories;

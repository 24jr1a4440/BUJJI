import categories from "../data/categories";

function Categories(){

return(

<>

<h2 className="title">Shop by Category</h2>

<div className="categoryGrid">

{categories.map((item)=>(

<div className="categoryCard" key={item.id}>

<div className="emoji">
{item.image}
</div>

<p>{item.name}</p>

</div>

))}

</div>

</>

);

}

export default Categories;

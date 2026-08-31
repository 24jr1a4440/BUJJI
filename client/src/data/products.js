const products = [
  {
    id: 1,
    name: "Fresh Organic Bananas",
    unit: "dozen",
    price: 120.0,
    image: "https://images.unsplash.com/photo-1571771894824-269f85b516f1?q=80&w=2940&auto=format&fit=crop",
    category: "Fruits",
    location: { lat: 12.9716, lng: 77.5946 }, // Bangalore
  },
  {
    id: 2,
    name: "Creamy Whole Milk",
    unit: "litre",
    price: 65.0,
    image: "https://images.unsplash.com/photo-1633562232430-873b870f4553?q=80&w=2940&auto=format&fit=crop",
    category: "Dairy",
    location: { lat: 12.9716, lng: 77.5946 }, // Bangalore
  },
  {
    id: 3,
    name: "Artisanal Brown Bread",
    unit: "loaf",
    price: 50.0,
    image: "https://images.unsplash.com/photo-1581332943446-35c3d08596f7?q=80&w=2940&auto=format&fit=crop",
    category: "Bakery",
    location: { lat: 12.9716, lng: 77.5946 }, // Bangalore
  },
  {
    id: 4,
    name: "Pasture-Raised Farm Fresh Eggs",
    unit: "dozen",
    price: 80.0,
    image: "https://images.unsplash.com/photo-1587486913049-52fc082a3838?q=80&w=2942&auto=format&fit=crop",
    category: "Dairy",
    location: { lat: 13.0827, lng: 80.2707 }, // Chennai
  },
  {
    id: 5,
    name: "Vine-Ripened Tomatoes",
    unit: "kg",
    price: 40.0,
    image: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?q=80&w=2940&auto=format&fit=crop",
    category: "Vegetables",
    location: { lat: 13.0827, lng: 80.2707 }, // Chennai
  },
  {
    id: 6,
    name: "Tender Chicken Breast Fillets",
    unit: "kg",
    price: 250.0,
    image: "https://images.unsplash.com/photo-1604503468825-a22a7b641341?q=80&w=2938&auto=format&fit=crop",
    category: "Meat",
    location: { lat: 13.0827, lng: 80.2707 }, // Chennai
  },
  {
    id: 7,
    name: "Premium Aged Basmati Rice",
    unit: "kg",
    price: 150.0,
    image: "https://images.unsplash.com/photo-1589734580748-6d78d018b143?q=80&w=2940&auto=format&fit=crop",
    category: "Grains",
    location: { lat: 19.076, lng: 72.8777 }, // Mumbai
  },
  {
    id: 8,
    name: "Extra Virgin Olive Oil",
    unit: "litre",
    price: 450.0,
    image: "https://images.unsplash.com/photo-1626186436147-59c3ef3d95ed?q=80&w=2940&auto=format&fit=crop",
    category: "Oils",
    location: { lat: 19.076, lng: 72.8777 }, // Mumbai
  },
  {
    id: 9,
    name: "Decadent Chocolate Ice Cream",
    unit: "litre",
    price: 200.0,
    image: "https://images.unsplash.com/photo-1563942998-154973843b9a?q=80&w=2801&auto=format&fit=crop",
    category: "Frozen",
    location: { lat: 19.076, lng: 72.8777 }, // Mumbai
  },
  {
    id: 10,
    name: "Soothing Green Tea Bags",
    unit: "box",
    price: 300.0,
    image: "https://images.unsplash.com/photo-1627435601361-ec25f2b74c20?q=80&w=2940&auto=format&fit=crop",
    category: "Beverages",
    location: { lat: 28.6139, lng: 77.209 }, // Delhi
  },
  {
    id: 11,
    name: "Crunchy California Almonds",
    unit: "kg",
    price: 800.0,
    image: "https://images.unsplash.com/photo-1609259721429-5279d3529f59?q=80&w=2940&auto=format&fit=crop",
    category: "Nuts",
    location: { lat: 28.6139, lng: 77.209 }, // Delhi
  },
  {
    id: 12,
    name: "Creamy Strawberry Ice Cream",
    unit: "litre",
    price: 220.0,
    image: "https://images.unsplash.com/photo-1532678463996-8d6d1b7353b4?q=80&w=2835&auto=format&fit=crop",
    category: "Frozen",
    location: { lat: 28.6139, lng: 77.209 }, // Delhi
  },
  {
    id: 13,
    name: "Crisp Red Delicious Apples",
    unit: "kg",
    price: 180.0,
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=2940&auto=format&fit=crop",
    category: "Fruits",
    location: { lat: 12.9716, lng: 77.5946 }, // Bangalore
  },
  {
    id: 14,
    name: "Sharp Cheddar Cheese Block",
    unit: "kg",
    price: 250.0,
    image: "https://images.unsplash.com/photo-1618164436241-44792f0d8b54?q=80&w=2940&auto=format&fit=crop",
    category: "Dairy",
    location: { lat: 19.076, lng: 72.8777 }, // Mumbai
  },
  {
    id: 15,
    name: "Himalayan Grown Potatoes",
    unit: "kg",
    price: 30.0,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba657?q=80&w=2940&auto=format&fit=crop",
    category: "Vegetables",
    location: { lat: 28.6139, lng: 77.209 }, // Delhi
  },
  {
    id: 16,
    name: "Classic Vanilla Bean Ice Cream",
    unit: "litre",
    price: 180.0,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c934d?q=80&w=2819&auto=format&fit=crop",
    category: "Frozen",
    location: { lat: 13.0827, lng: 80.2707 }, // Chennai
  },
  {
    id: 17,
    name: "Authentic Sona Masoori Rice",
    unit: "kg",
    price: 130.0,
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?q=80&w=2940&auto=format&fit=crop",
    category: "Grains",
    location: { lat: 12.9716, lng: 77.5946 }, // Bangalore
  },
  {
    id: 18,
    name: "Sweet Baby Carrots",
    unit: "kg",
    price: 50.0,
    image: "https://images.unsplash.com/photo-1590868309235-e0f046a58298?q=80&w=2787&auto=format&fit=crop",
    category: "Vegetables",
    location: { lat: 19.076, lng: 72.8777 }, // Mumbai
  },
  {
    id: 19,
    name: "Freshly Squeezed Orange Juice",
    unit: "litre",
    price: 120.0,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=2940&auto=format&fit=crop",
    category: "Beverages",
    location: { lat: 28.6139, lng: 77.209 }, // Delhi
  },
  {
    id: 20,
    name: "Gourmet Pistachio Ice Cream",
    unit: "litre",
    price: 250.0,
    image: "https://images.unsplash.com/photo-1580910363289-98a43c338958?q=80&w=2825&auto=format&fit=crop",
    category: "Frozen",
    location: { lat: 12.9716, lng: 77.5946 }, // Bangalore
  },
];

export default products;
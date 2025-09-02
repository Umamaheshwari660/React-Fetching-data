
import React, { useEffect, useState } from "react";
import "./App.css"; // Import CSS file

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products from API
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="container">
      <h1>🛒 Product List</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p> {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;





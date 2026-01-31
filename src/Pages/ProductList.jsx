import { useState } from "react";
import ProductCard from "../Components/ProductCard";
import "../Css Files/Product.css";
const products = [
  { id: 1, name: "Laptop", price: 400 },
  { id: 2, name: "Phone", price: 200 },
  { id: 3, name: "Watch", price: 80 },
  { id: 4, name: "Headphone", price: 30 },
  { id: 5, name: "Keyboard", price: 38 },
  { id: 6, name: "Computer", price: 600 },
  { id: 7, name: "Airpods", price: 45 },
  { id: 8, name: "Charger", price: 25 },
  { id: 9, name: "Mouse", price: 250 },
  { id: 10, name: "Bag", price: 800 },
  { id: 11, name: "Handfree", price: 150 },
  { id: 12, name: "Charger", price: 300 },
  { id: 13, name: "shoes", price: 2200 },
  { id: 14, name: "Jacket", price: 5300 },
  { id: 15, name: "Key Chain", price: 400 },
  { id: 16, name: "Colors kit", price: 700 },

];
function ProductList() {
  const [search,setSearch] = useState("")
  if(products.length===0){
    return <p>no result</p>
  }
  const filteredProducts = products.filter(product=>product.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="product-grid">
       <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      <div className="row">
       {filteredProducts.length === 0 ? (
  <p className="no-items">No items found</p>
) : (
  filteredProducts.map((p) => (
    <div key={p.id} className="col-md-3 col-sm-6 mb-4">
      <ProductCard products={p} />
    </div>
  ))
)}

        
      </div>
    </div>
  );
}

export default ProductList;

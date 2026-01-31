import { useCart } from "../Context/CartContext";
import "../Css Files/ProductCard.css";

function ProductCard({ products }) {
  const { addToCart } = useCart();

  return (
    <div className="shop-card">
      <span className="shop-price-badge">${products.price}</span>

      <div className="shop-card-image">🛍️</div>

      <h5 className="shop-card-title">{products.name}</h5>
      <div className="shop-card-price">${products.price}</div>

      <button className="shop-add-btn" onClick={() => addToCart(products)}>
        Add to Cart 
      </button>
    </div>
  );
}

export default ProductCard;

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import CartPage from "./Pages/CartPage";

import { CartProvider, useCart } from "./Context/CartContext";
import "./Css Files/App.css";
import { useEffect,useState } from "react";

function Navbar() {
  const { cart } = useCart();
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
     setTimeout(() => setLoading(false), 800);
  },[])
  if (loading) return <NavbarSkeleton />;
  function NavbarSkeleton() {
    return (
      <header className="shop-navbar">
      <div className="shop-nav-inner">
        <div className="skeleton skeleton-brand"></div>

        <div className="shop-links">
          <div className="skeleton skeleton-link"></div>
          <div className="skeleton skeleton-link"></div>
        </div>
      </div>
    </header>
  );
}


  return (
    <header className="shop-navbar">
      <div className="shop-nav-inner">
        <div className="shop-brand">MyShopping</div>

        <div className="shop-links">
          <Link className="shop-link" to="/">
            Home
          </Link>

          <Link className="shop-link cart-link" to="/cart">
            Cart
            <span className="cart-badge">{cart.length}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

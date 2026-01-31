import { useCart } from "../Context/CartContext";
import "../Css Files/Cart.css";

function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart();
  return (
    <div className="cart-page">
      <div className="cart-card">
        <div className="cart-header">
          <h4>My Favourites</h4>
        </div>

        <div className="card-body">
          {cart.length === 0 ? (
            <div className="cart-empty">No items in cart</div>
          ) : (
            <table className="table cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>${item.price}</td>
                    <td>
                      <input
                        className="cart-qty"
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) =>
                          updateQty(item.id, Number(e.target.value))
                        }
                      />
                    </td>
                    <td>${item.price * item.qty}</td>
                    <td>
                      <button
                        className="cart-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {cart.length > 0 && <div className="cart-total">Total: ${total}</div>}
        </div>
      </div>
    </div>
  );
}

export default Cart;

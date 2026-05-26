import { useContext } from "react";
import { CartContext } from "./context/CartContext";

export default function Cart() {
  const { cartItems, cartCount, removeFromCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Your Cart ({cartCount} items)</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="card shadow p-4">

          {/* Product List */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center justify-content-between border-bottom py-3"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "contain"
                  }}
                />

               <div
              style={{
                borderBottom: "1px solid #ddd",
                paddingBottom: "10px",
                marginBottom: "10px"
              }}
            >
              <h6 className="mb-1">{item.title}</h6>

              <small className="text-muted">
                {item.category?.name}
              </small>

              <p className="mb-2 text-success">${item.price}</p>

              {/* Quantity */}
              <div className="mb-2">
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>

                <span style={{ margin: "0 10px", fontWeight: "bold" }}>
                  {item.quantity}
                </span>

                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
              </div>

              {/* Remove button below */}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
                            
            </div>
          </div>
        ))}
        {/* Total Section */}
        <div className="mt-4 d-flex justify-content-between align-items-center">
          <h4>Total: ${total}</h4>

          <button
            className="btn btn-success"
            onClick={() => alert("Order Placed Successfully!")}
          >
            Place Order
          </button>
        </div>

      </div>
    )}
  </div>
);
}
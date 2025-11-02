import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../App.css';

const Cart = () => {
  // NOTE: You are using the original removeFromCart, which should be updated
  // in your context to match the removeItem/updateQuantity pattern for consistency.
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/payment');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty</h2>
        <p>Add some fresh products to your cart!</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h2>Shopping Cart</h2>
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                
                {/* FIX APPLIED: Changed to item.product.imageUrl */}
                <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-image" />
                
                <div className="item-details">
                  {/* FIX APPLIED: Accessing nested properties */}
                  <h3>{item.product.name}</h3>
                  <p className="category">{item.product.category}</p>
                  <p className="price">₹{item.product.price}</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                {/* FIX APPLIED: Accessing nested product price for item total */}
                <div className="item-total">₹{(item.product.price * item.quantity).toFixed(2)}</div>
                <button 
                  onClick={() => removeFromCart(item.id)} 
                  className="btn btn-danger remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-item">
              <span>Subtotal:</span>
              <span>₹{getCartTotal().toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <span>Delivery Fee:</span>
              <span>₹40.00</span>
            </div>
            <div className="summary-item total">
              <span>Total:</span>
              <span>₹{(getCartTotal() + 40).toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="btn btn-primary checkout-btn">
              Proceed to Checkout
            </button>
            <button onClick={clearCart} className="btn btn-danger">
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
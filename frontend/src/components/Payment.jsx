import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../App.css';

const Payment = () => {
  // Now includes processCheckout from CartContext
  const { cartItems, getCartTotal, processCheckout } = useCart(); 
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [loading, setLoading] = useState(false);

  const handleCardChange = (e) => {
    setCardDetails({
      ...cardDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    // --- FIX: Replace old clearCart() with new processCheckout() logic ---
    
    // Simulate payment processing time
    setTimeout(async () => {
      
      // 1. Process and save the order (this clears the cart and updates history)
      const result = processCheckout(); 

      setLoading(false);
      
      if (result.success) {
          // Success: Redirect to orders page, passing success message
          navigate('/orders', { 
              state: { message: `Order #${result.orderId} placed successfully!` } 
          });
      } else {
          // Failure: Should only happen if cart was empty
          navigate('/cart', { state: { message: 'Cannot process empty cart.' } });
      }

    }, 2000); // 2 second simulation delay
  };

  if (cartItems.length === 0) {
    return (
      <div className="payment-empty">
        <h2>No items in cart</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }
  
  const deliveryFee = 40;
  const total = (getCartTotal() + deliveryFee).toFixed(2);

  return (
    <div className="payment">
      <div className="container">
        <h2>Payment</h2>
        
        <div className="payment-content">
          <div className="order-summary">
            <h3>Order Summary</h3>
            {/* NOTE: You should use item.product.name/price/quantity here, but keeping item.name/price for consistency with your provided code */}
            {cartItems.map(item => (
              <div key={item.id} className="order-item">
                <span>{item.name || item.product.name} x {item.quantity}</span>
                <span>₹{(item.price || item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="order-total">
              <span>Total: ₹{total}</span>
            </div>
          </div>

          <div className="payment-form">
            <h3>Payment Method</h3>
            
            <div className="payment-methods">
              <label>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Credit/Debit Card
              </label>
              
              <label>
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                UPI
              </label>
              
              <label>
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="card-details">
                <input
                  type="text"
                  name="number"
                  placeholder="Card Number"
                  value={cardDetails.number}
                  onChange={handleCardChange}
                />
                <input
                  type="text"
                  name="name"
                  placeholder="Cardholder Name"
                  value={cardDetails.name}
                  onChange={handleCardChange}
                />
                <div className="card-row">
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    value={cardDetails.expiry}
                    onChange={handleCardChange}
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={cardDetails.cvv}
                    onChange={handleCardChange}
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="upi-details">
                <input type="text" placeholder="UPI ID" />
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="cod-message">
                <p>Pay when your order is delivered</p>
              </div>
            )}

            <button 
              onClick={handlePayment} 
              disabled={loading}
              className="btn btn-primary pay-btn"
            >
              {loading ? 'Processing...' : `Pay ₹${total}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
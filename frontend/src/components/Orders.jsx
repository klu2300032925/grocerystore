import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../App.css';

const Orders = () => {
  const { user } = useAuth();
  const { orderHistory } = useCart(); 
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  // Function to format the date AND time professionally
  const formatOrderDateTime = (isoString) => {
      if (!isoString) return 'N/A';
      const date = new Date(isoString);
      return date.toLocaleTimeString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric',
          hour: '2-digit', 
          minute: '2-digit' 
      });
  };

  // Effect to display success messages passed from the payment page
  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
      const timer = setTimeout(() => setMessage(''), 5000); 
      return () => clearTimeout(timer);
    }
  }, [location]);

  // If user is not logged in, show authentication prompt
  if (!user) {
    return (
      <div className="orders container">
        <div className="auth-required">
          <h2>Please log in to view your orders</h2>
          <p>Your order history is private and requires authentication.</p>
          <button onClick={() => navigate('/login')} className="btn btn-primary">Go to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h2 className="page-title">My Orders</h2>
        
        {message && <div className="success-message">{message}</div>}
        
        {orderHistory.length === 0 ? (
          <div className="no-orders">
            <h3>No orders found.</h3>
            <p>Your order history is empty. Start shopping!</p>
          </div>
        ) : (
          <div className="orders-list">
            {orderHistory.map(order => (
              <div key={order.id} className="order-card">
                
                <div className="order-header">
                  <span className="order-id-label">Order # {order.id}</span>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
                
                {/* DISPLAY DATE AND TIME NEATLY */}
                <div className="order-date">
                    Placed On: {formatOrderDateTime(order.date)}
                </div>
                
                <hr className="order-divider" />
                
                <div className="order-details-summary">
                    <h4>Items Ordered:</h4>
                    
                    <div className="order-items">
                      {/* ITEM LISTING: Line by Line */}
                      {order.items.map((item, index) => (
                        <div key={index} className="order-item">
                          <span className="item-name">{item.name} x {item.quantity} ({item.unit})</span>
                          <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                </div>
                
                {/* FINAL TOTAL DISPLAY */}
                <div className="order-footer">
                  <span className="total-label">Final Total:</span>
                  <span className="total-amount">₹{order.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
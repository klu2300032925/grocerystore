import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaLeaf, FaShoppingCart } from 'react-icons/fa';
import '../App.css';

const Header = () => {
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const productToCategoryMap = {
    'apple': 'fruits', 'banana': 'fruits', 'grapes': 'fruits', 'mango': 'fruits',
    'orange': 'fruits', 'pineapple': 'fruits', 'strawberry': 'fruits', 'kiwi': 'fruits',
    'dragon fruit': 'fruits', 'papaya': 'fruits', 'pomegranate': 'fruits', 'watermelon': 'fruits',
    'carrot': 'vegetables', 'onion': 'vegetables', 'potato': 'vegetables', 'tomato': 'vegetables',
    'broccoli': 'vegetables', 'spinach': 'vegetables', 'cucumber': 'vegetables', 'capsicum': 'vegetables',
    'brinjal': 'vegetables', 'lady finger': 'vegetables', 'beetroot': 'vegetables', 'bitter gourd': 'vegetables',
    'milk': 'dairy', 'cheese block': 'dairy', 'yogurt': 'dairy', 'butter': 'dairy',
    'paneer': 'dairy', 'cream': 'dairy', 'ghee': 'dairy', 'curd': 'dairy',
    'butter milk': 'dairy', 'lassi': 'dairy', 'cream cheese': 'dairy', 'mishti doi': 'dairy',
    'wheat flour': 'grains', 'basmati rice': 'grains', 'oats': 'grains', 'corn flakes': 'grains',
    'brown sugar': 'grains', 'lentils': 'grains', 'ragi flour': 'grains', 'semolina': 'grains',
    'wheat grains': 'grains', 'rajma': 'grains', 'poha': 'grains', 'corn': 'grains',
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    
    const productCategory = productToCategoryMap[query];
    if (productCategory) {
        navigate(`/${productCategory}`);
        return;
    }
    
    const categories = ['home', 'fruits', 'vegetables', 'dairy', 'grains'];
    if (categories.includes(query)) {
      navigate(`/${query === 'home' ? '' : query}`);
      return;
    } 
    
    if (query) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <FaLeaf style={{ color: '#28a745', marginRight: '8px' }} />
            <h2>FreshlyKart</h2>
          </Link>

          <form onSubmit={handleSearch} className="search-bar">
            <input
              type="text"
              placeholder="Search for fruits, vegetables, dairy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <nav className="nav-links main-nav">
            <Link to="/">Home</Link>
            <Link to="/fruits">Fruits</Link>
            <Link to="/vegetables">Vegetables</Link>
            <Link to="/dairy">Dairy</Link>
            <Link to="/grains">Grains</Link>
          </nav>

          <div className="auth-cart-group">
            <Link to="/cart" className="cart-link">
              <FaShoppingCart style={{ marginRight: '5px' }} />
              Cart ({getCartItemsCount()})
            </Link>

            {user ? (
              <div className="user-menu">
                <span>Welcome, {user.name}</span>
                <Link to="/orders">Orders</Link>
                <button onClick={handleLogout} className="btn btn-danger">Logout</button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="btn auth-link-btn">Login</Link>
                <Link to="/signup" className="btn btn-primary signup-btn">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
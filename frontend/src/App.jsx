import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Home from './components/Home';
import Fruits from './components/Fruits';
import Vegetables from './components/Vegetables';
import Dairy from './components/Dairy';
import Grains from './components/Grains';
import ProductPage from './components/ProductPage';
import Cart from './components/Cart';
import Login from './components/Login';
import Signup from './components/Signup';
import Payment from './components/Payment';
import Orders from './components/Orders';
import AboutUs from './components/AboutUs';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/fruits" element={<Fruits />} />
                <Route path="/vegetables" element={<Vegetables />} />
                <Route path="/dairy" element={<Dairy />} />
                <Route path="/grains" element={<Grains />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/about" element={<AboutUs />} />
              </Routes>
            </main>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
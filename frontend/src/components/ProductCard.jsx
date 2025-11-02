import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../App.css';

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.imageUrl} alt={product.name} className="product-image" />
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          {/* REMOVED: <p className="product-category">Category: {product.category || 'Fresh Goods'}</p> */}
          <div className="product-price">
            <span className="current-price">₹{product.price} / {product.unit}</span>
          </div>
        </div>
      </Link>

      <div className="quantity-control">
        
        {quantity === 0 && (
          <button 
            onClick={() => addToCart(product)} 
            className="btn btn-primary add-to-cart-btn full-width"
          >
            Add to Cart
          </button>
        )}

        {quantity > 0 && (
            <>
                <button 
                    onClick={() => removeFromCart(product.id)} 
                    className="btn qty-btn minus-btn"
                >
                    -
                </button>
                <span className="qty-display">{quantity}</span>
                <button 
                    onClick={() => addToCart(product)} 
                    className="btn qty-btn plus-btn"
                >
                    +
                </button>
            </>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
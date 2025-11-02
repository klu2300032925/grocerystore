import React, { useState } from 'react';
import ProductCard from './ProductCard';
import '../App.css';

const TOP_VEGETABLES = [
    { id: 101, name: "Carrot", price: 40, unit: "kg", imageUrl: "/product_images/carrot.jpg" },
    { id: 102, name: "Onion", price: 50, unit: "kg", imageUrl: "/product_images/onion.jpg" },
    { id: 103, name: "Potato", price: 30, unit: "kg", imageUrl: "/product_images/potato.jpg" },
    { id: 104, name: "Tomato", price: 70, unit: "kg", imageUrl: "/product_images/tomato.jpg" },
    { id: 105, name: "Broccoli", price: 110, unit: "piece", imageUrl: "/product_images/broccoli.jpg" },
    { id: 106, name: "Spinach", price: 45, unit: "bunch", imageUrl: "/product_images/spinach.jpg" },
    { id: 107, name: "Cucumber", price: 35, unit: "kg", imageUrl: "/product_images/cucumber.jpg" },
    { id: 108, name: "Capsicum", price: 90, unit: "kg", imageUrl: "/product_images/capsicum.jpg" },
    { id: 109, name: "Brinjal", price: 60, unit: "kg", imageUrl: "/product_images/brinjal.jpg" },
    { id: 110, name: "Lady Finger", price: 45, unit: "kg", imageUrl: "/product_images/lady_finger.jpg" },
    { id: 111, name: "Beetroot", price: 55, unit: "kg", imageUrl: "/product_images/beetroot.jpg" },
    { id: 112, name: "Bitter Gourd", price: 80, unit: "kg", imageUrl: "/product_images/bitter_gourd.jpg" },
];

function Vegetables() {
  const [quantities, setQuantities] = useState({}); 

  const handleAdd = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleSubtract = (id) => {
    setQuantities(prev => {
      const currentQty = prev[id] || 0;
      
      if (currentQty <= 1) {
        const newQuantities = { ...prev };
        delete newQuantities[id];
        return newQuantities;
      }
      
      return { ...prev, [id]: currentQty - 1 };
    });
  };

  return (
    <div className="category-page">
      <div className="container">
        <h1>Fresh Vegetables</h1>
        <p className="page-description">Farm-fresh vegetables for your healthy lifestyle</p>
        
        <div className="products-grid"> 
          {TOP_VEGETABLES.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              quantity={quantities[product.id] || 0} 
              onAdd={handleAdd} 
              onSubtract={handleSubtract} 
            />
          ))}
        </div>

        {TOP_VEGETABLES.length === 0 && (
          <div className="no-products">
            <h3>No vegetables available at the moment</h3>
            <p>Please check back later for fresh stock</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Vegetables;
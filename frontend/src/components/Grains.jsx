import React, { useState } from 'react';
import ProductCard from './ProductCard';
import '../App.css';

const TOP_GRAINS = [
    { id: 301, name: "Wheat Flour", price: 400, unit: "5kg", imageUrl: "/product_images/wheat.jpg" },
    { id: 302, name: "Basmati Rice", price: 800, unit: "5kg", imageUrl: "/product_images/rice.jpg" },
    { id: 303, name: "Oats", price: 180, unit: "500g", imageUrl: "/product_images/oats.jpg" },
    { id: 304, name: "Corn Flakes", price: 120, unit: "box", imageUrl: "/product_images/cornflakes.jpg" },
    { id: 305, name: "Brown Sugar", price: 90, unit: "kg", imageUrl: "/product_images/brown_sugar.jpg" },
    { id: 306, name: "Lentils (Moong)", price: 130, unit: "kg", imageUrl: "/product_images/lentils.jpg" },
    { id: 307, name: "Ragi Flour", price: 80, unit: "kg", imageUrl: "/product_images/ragi.jpg" },
    { id: 308, name: "Semolina (Suji)", price: 60, unit: "kg", imageUrl: "/product_images/semolina.jpg" },
    { id: 309, name: "Wheat Grains", price: 90, unit: "kg", imageUrl: "/product_images/wheat_grains.jpg" },
    { id: 310, name: "Rajma (Kidney Beans)", price: 160, unit: "kg", imageUrl: "/product_images/rajma.jpg" },
    { id: 311, name: "Poha (Flattened Rice)", price: 70, unit: "kg", imageUrl: "/product_images/poha.jpg" },
    { id: 312, name: "Corn", price: 40, unit: "piece", imageUrl: "/product_images/corn.jpg" },
];

function Grains() {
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
        <h1>Grains & Cereals</h1>
        <p className="page-description">High-quality grains, pulses and cereals for your kitchen</p>
        
        <div className="products-grid"> 
          {TOP_GRAINS.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              quantity={quantities[product.id] || 0} 
              onAdd={handleAdd} 
              onSubtract={handleSubtract} 
            />
          ))}
        </div>

        {TOP_GRAINS.length === 0 && (
          <div className="no-products">
            <h3>No grains available at the moment</h3>
            <p>Please check back later for fresh stock</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Grains;
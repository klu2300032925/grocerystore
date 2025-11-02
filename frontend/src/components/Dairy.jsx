import React, { useState } from 'react';
import ProductCard from './ProductCard';
import '../App.css';

const TOP_DAIRY = [
    { id: 201, name: "Milk", price: 65, unit: "litre", imageUrl: "/product_images/milk.jpg" },
    { id: 202, name: "Cheese Block", price: 350, unit: "200g", imageUrl: "/product_images/cheese.jpg" },
    { id: 203, name: "Yogurt", price: 100, unit: "cup", imageUrl: "/product_images/yogurt.jpg" },
    { id: 204, name: "Butter", price: 250, unit: "pack", imageUrl: "/product_images/butter.jpg" },
    { id: 205, name: "Paneer", price: 180, unit: "250g", imageUrl: "/product_images/paneer.jpg" },
    { id: 206, name: "Cream", price: 85, unit: "200ml", imageUrl: "/product_images/cream.jpg" },
    { id: 207, name: "Ghee", price: 600, unit: "litre", imageUrl: "/product_images/ghee.jpg" },
    { id: 208, name: "Curd", price: 40, unit: "500g", imageUrl: "/product_images/curd.jpg" },
    { id: 209, name: "Butter Milk", price: 30, unit: "500ml", imageUrl: "/product_images/butter_milk.jpg" },
    { id: 210, name: "Lassi", price: 45, unit: "300ml", imageUrl: "/product_images/lassi.jpg" },
    { id: 211, name: "Cream Cheese", price: 220, unit: "200g", imageUrl: "/product_images/cream_cheese.jpg" },
    { id: 212, name: "Mishti Doi", price: 60, unit: "cup", imageUrl: "/product_images/mishti_doi.jpg" },
];

function Dairy() {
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
        <h1>Dairy Products</h1>
        <p className="page-description">Fresh milk, cheese, yogurt and other dairy essentials</p>
        
        <div className="products-grid"> 
          {TOP_DAIRY.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              quantity={quantities[product.id] || 0} 
              onAdd={handleAdd} 
              onSubtract={handleSubtract} 
            />
          ))}
        </div>

        {TOP_DAIRY.length === 0 && (
          <div className="no-products">
            <h3>No dairy products available at the moment</h3>
            <p>Please check back later for fresh stock</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dairy;
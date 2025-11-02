import React, { useState } from 'react';
import ProductCard from './ProductCard';
import '../App.css';

const TOP_FRUITS = [
    { id: 1, name: "Apple", price: 150, unit: "kg", imageUrl: "/product_images/apple.jpg" },
    { id: 2, name: "Banana", price: 60, unit: "dozen", imageUrl: "/product_images/banana.jpg" },
    { id: 3, name: "Grapes", price: 120, unit: "kg", imageUrl: "/product_images/grapes.jpg" },
    { id: 4, name: "Mango", price: 200, unit: "kg", imageUrl: "/product_images/mango.jpg" },
    { id: 5, name: "Orange", price: 80, unit: "kg", imageUrl: "/product_images/orange.jpg" },
    { id: 6, name: "Pineapple", price: 90, unit: "piece", imageUrl: "/product_images/pineapple.jpg" },
    { id: 7, name: "Strawberry", price: 250, unit: "box", imageUrl: "/product_images/strawberry.jpg" },
    { id: 8, name: "Kiwi", price: 300, unit: "pack", imageUrl: "/product_images/kiwi.jpg" },
    { id: 9, name: "Dragon Fruit", price: 450, unit: "piece", imageUrl: "/product_images/dragon_fruit.jpg" },
    { id: 10, name: "Papaya", price: 75, unit: "kg", imageUrl: "/product_images/papaya.jpg" },
    { id: 11, name: "Pomegranate", price: 280, unit: "kg", imageUrl: "/product_images/pomegranate.jpg" },
    { id: 12, name: "Watermelon", price: 50, unit: "piece", imageUrl: "/product_images/watermelon.jpg" },
];

function Fruits() {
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
        <h1>Fresh Fruits</h1>
        <p className="page-description">Get the freshest and juiciest fruits delivered to your home</p>
        
        <div className="products-grid"> 
          {TOP_FRUITS.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              quantity={quantities[product.id] || 0} 
              onAdd={handleAdd} 
              onSubtract={handleSubtract} 
            />
          ))}
        </div>

        {TOP_FRUITS.length === 0 && (
          <div className="no-products">
            <h3>No fruits available at the moment</h3>
            <p>Please check back later for fresh stock</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Fruits;
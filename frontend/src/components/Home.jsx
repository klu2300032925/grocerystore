import React from 'react'; // Removed useState, useEffect imports
import { Link } from 'react-router-dom';
// Removed ProductCard and productService imports
import '../App.css';

const Home = () => {
  // Removed state and effect logic for products and loading

  const categories = [
    { name: 'Fruits', image: '/fruits.jpg', path: '/fruits' },
    { name: 'Vegetables', image: '/vegetables.jpg', path: '/vegetables' },
    { name: 'Dairy', image: '/dairy.jpg', path: '/dairy' },
    { name: 'Grains', image: '/grains.jpg', path: '/grains' }
  ];

  // Since we aren't fetching, no loading check is necessary

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh Groceries Delivered to Your Doorstep</h1>
          <p>Get the freshest fruits, vegetables, dairy products and more at amazing prices</p>
          <Link to="/fruits" className="btn btn-primary">Shop Now</Link>
        </div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          {categories.map(category => (
            <Link key={category.name} to={category.path} className="category-card">
              <img src={category.image} alt={category.name} />
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* REMOVED: The entire Featured Products section goes here. */}
    </div>
  );
};

export default Home;
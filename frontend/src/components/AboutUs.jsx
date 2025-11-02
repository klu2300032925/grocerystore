import React from 'react';
import '../App.css';

const AboutUs = () => {
  return (
    <div className="about-us">
      <div className="container">
        <h2>About FreshlyKart</h2>
        
        <div className="about-content">
          <section className="mission">
            <h3>Our Mission</h3>
            <p>
              At FreshlyKart, we believe everyone deserves access to fresh, high-quality 
              groceries delivered right to their doorstep. We connect local farmers and 
              producers directly with consumers, ensuring the freshest products at 
              competitive prices.
            </p>
          </section>

          <section className="values">
            <h3>Our Values</h3>
            <div className="values-grid">
              <div className="value-card">
                <h4>Freshness Guaranteed</h4>
                <p>All our products are sourced daily and delivered fresh</p>
              </div>
              <div className="value-card">
                <h4>Quality Assurance</h4>
                <p>Rigorous quality checks for every product we deliver</p>
              </div>
              <div className="value-card">
                <h4>Customer First</h4>
                <p>Your satisfaction is our top priority</p>
              </div>
              <div className="value-card">
                <h4>Support Local</h4>
                <p>We work directly with local farmers and producers</p>
              </div>
            </div>
          </section>

          <section className="contact">
            <h3>Contact Us</h3>
            <p>Email: support@freshlykart.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Address: 123 Grocery Street, Fresh City, FC 560001</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
import "../Home/Home.css"
import heroImage from "../../assets/1.png";
import categoryImage from "../../assets/1.png";
import React, { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products?offset=0&limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);
  return (
    <div className="home-page">
     

      {/* Hero Section */}
      <section className="hero d-flex justify-content-center align-items-center text-center">
        <div className="overlay"></div>
        <div className="hero-content m-0">
          <h1>Discover Your Style</h1>
          <p>
            Explore the finest looks and timeless quality at our exclusive <br />
            online store. Find pieces that match your style and elevate your wardrobe.
          </p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="categories-title text-center py-5">
          <h2 className="fw-bold">Explore Our Categories</h2>
        </div>
        <div className="category">
          <div className="container">
            <div className="row">
              <div className="col-md-3">
                  <div className="category text-center p-5 rounded-3 bg-white shadow">
            <i className="fa-solid fa-t-shirt fa-3x text-primary"></i>
            <p>Fashion</p>
          </div>
              </div>
              <div className="col-md-3">
                  <div className="category text-center p-5 rounded-3 bg-white shadow">
            <i className="fa-solid fa-clock fa-3x text-primary"></i>
            <p>Accessories</p>
          </div>
              </div>
              <div className="col-md-3">
                  <div className="category text-center p-5 rounded-3 bg-white shadow">
            <i className="fa-solid fa-laptop fa-3x text-primary"></i>
            <p>Fashion</p>
          </div>
              </div>
              <div className="col-md-3">
                  <div className="category text-center p-5 rounded-3 bg-white shadow">
            <i className="fa-solid fa-chair fa-3x text-primary"></i>
            <p>Fashion</p>
          </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
        <section className="best-sellers">
      <h2>Our Best Sellers</h2>
      <div className="product-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="product">
              <img
                src={product.images?.[0]}
                alt={product.title}
              />
              <p>{product.title}</p>
              <span>${product.price}</span>
            </div>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
    </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>Stay Updated with Our Latest Collections</h2>
        <p>
          Sign up for our newsletter to receive exclusive deals and new product alerts.
        </p>
        <form>
          <input type="email" placeholder="Enter your email" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href="#">Quick Links</a>
          <a href="#">Company</a>
          <a href="#">Support</a>
        </div>
        <p>© 2025 E-commerceStorefront. All rights reserved.</p>
      </footer>
    </div>
  );
}

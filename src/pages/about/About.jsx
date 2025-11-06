import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="About-page">
      {/* ===== Header ===== */}

      {/* ===== Hero Section ===== */}
      <section className="hero-section d-flex justify-content-center align-items-center">
        <div className="hero-content">
          <h1>Our Story, Your Style</h1>
          <p>
            At E-commerce Storefront, we believe shopping should be an
            experience. Discover our journey from a passion project to a curated
            collection of premium products crafted with care and designed for
            you.
          </p>
        </div>
      </section>

      {/* ===== Mission Section ===== */}
      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to empower individuals to express their unique style
          through thoughtfully curated products. We are committed to sourcing
          high-quality, sustainable goods that bring joy and value to everyday
          life, fostering a community built on shared appreciation for
          craftsmanship and design.
        </p>
      </section>

      {/* ===== Team Section ===== */}
      <section className="team-section">
        <h2>Our Dedicated Team</h2>
        <div className="team-members">
          <div className="member">
           <i className="fa-solid fa-laptop-code text-primary fa-2x"></i>
            <h3>Youssef 3del</h3>
            
          </div>
          <div className="member">
            <i className="fa-solid fa-laptop-code text-primary fa-2x"></i>
            <h3>Mo7mamed 7ofny</h3>
            
          </div>
          <div className="member">
            <i className="fa-solid fa-laptop-code text-primary fa-2x"></i>
            <h3>3mr Sayed</h3>
            
          </div>
          <div className="member">
            <i className="fa-solid fa-laptop-code text-primary fa-2x"></i>
            <h3>Tarek 3zmy</h3>
            
          </div>
          <div className="member">
            <i className="fa-solid fa-laptop-code text-primary fa-2x"></i>
            <h3>A7med Mo7amed</h3>
            
          </div>
          <div className="member">
            <i className="fa-solid fa-laptop-code text-primary fa-2x"></i>
            <h3>3mr Tamer</h3>
            
          </div>
        </div>
      </section>

      {/* ===== About Form Section ===== */}
      <form>
          <div className="container">
            <div className="row gy-4">
              <div className="form-title text-center">
                <h2 className="fw-bold">Get in Touch</h2>
                <p>
                  Have a question or just want to say hello? Fill out the form
                  below and we'll get back to you as soon as possible.
                </p>
              </div>
              <div className="col-md-6">
                
                <input className="w-100" type="text" id="name"  placeholder="Youssef 3del"/>
              </div>
              <div className="col-md-6">
                
                <input className="w-100" type="email" id="email" placeholder="Youssef3del@g.com"/>
              </div>
              <div className="col-md-12">
                
                <textarea className="w-100" name="message" id="message" placeholder="Tell us how can help you"></textarea>
              </div>
              <div className="col-md-12">
                <button className="w-100 btn btn-primary">Send Message</button>
              </div>
            </div>
          </div>
        </form>

      {/* ===== Location Section ===== */}
      <section className="location-section">
        <div className="container">
            <div className="row">
                <div className="location-title">
                    <h2 className="text-center fw-bold">Our Location</h2>
                </div>
                <div className="col-md-12">
                    <div className="map-container" style={{ textAlign: "center", margin: "20px 0" }}>
      <iframe
        title="Google Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55805.67127045303!2d31.143184215817445!3d29.050885762058343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145a25e1064f72af%3A0xbacfa92a1eed60ea!2z2KjZhtmKINiz2YjZitmB2Iwg2YLYs9mFINio2YbZiiDYs9mI2YrZgdiMINmF2LHZg9iyINio2YbZiSDYs9mI2YrZgdiMINmF2K3Yp9mB2LjYqSDYqNmG2Yog2LPZiNmK2YE!5e0!3m2!1sar!2seg!4v1762374325229!5m2!1sar!2seg"
        width="900"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
                </div>
            </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <p>© 2025 E-commerce Storefront. All rights reserved.</p>
      </footer>
    </div>
  );
}

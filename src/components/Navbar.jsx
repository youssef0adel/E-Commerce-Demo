import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { count } = useCart();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">E-Commerce (Demo)</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">

          {/* Left Menu */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
                to="/"
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
                to="/shop"
              >
                Shop
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
                to="/about"
              >
                About
              </NavLink>
            </li>
          </ul>

          {/* Right Menu */}
          <ul className="navbar-nav ms-auto">

            {/* Cart */}
            <li className="nav-item me-3 position-relative">
              <NavLink 
                className={({ isActive }) => "nav-link position-relative" + (isActive ? " active" : "")}
                to="/cart"
              >
                <FaShoppingCart />
                <span className="ms-1">Cart</span>

                {count > 0 && (
                  <span 
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {count}
                  </span>
                )}
              </NavLink>
            </li>

            {/* User Dropdown */}
            <li className="nav-item dropdown">
              {currentUser ? (
                <>
                  <button 
                    className="nav-link dropdown-toggle bg-transparent border-0 text-white"
                    id="userDropdown"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <FaUser className="me-1" /> {currentUser.name}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                    <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
                  </ul>
                </>
              ) : (
                <NavLink 
                  className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
                  to="/login"
                >
                  Login
                </NavLink>
              )}
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

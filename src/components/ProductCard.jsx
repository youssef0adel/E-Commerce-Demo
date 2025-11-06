import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card h-100 shadow-sm">
      <Link to={`/product/${product.id}`}>
        <img src={product.image || `https://picsum.photos/seed/${product.id}/300/300`} className="card-img-top" alt={product.title} style={{objectFit: 'contain', height: '200px'}} />
      </Link>
      <div className="card-body d-flex flex-column">
        <h6 className="product-title mb-2"><Link to={`/product/${product.id}`} className="text-decoration-none text-dark">{product.title}</Link></h6>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong className="text-primary">${Number(product.price).toFixed(2)}</strong>
          <button className="btn btn-sm btn-outline-primary" onClick={() => addToCart(product, 1)}>Add</button>
        </div>
      </div>
    </div>
  );
}

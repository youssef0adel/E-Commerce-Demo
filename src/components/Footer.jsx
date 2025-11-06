import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-3 mt-auto">
      <div className="container d-flex justify-content-between">
        <div>© {new Date().getFullYear()} ShopDemo</div>
        <div>
          <a className="text-white me-2" href="#">Privacy</a>
          <a className="text-white" href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}

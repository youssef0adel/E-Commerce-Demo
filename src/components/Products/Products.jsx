import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Filters/Sidebar";
import "../Products/Products.css";
import { useCart } from "../../contexts/CartContext";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState({ min: null, max: null });
  const [page, setPage] = useState(1);
  const perPage = 12;

  const navigate = useNavigate();
  const { addToCart } = useCart(); 

  const getProducts = async () => {
    try {
      let url = "https://api.escuelajs.co/api/v1/products";

      if (category !== "all") {
        url += `/?categorySlug=${category}`;
      }

      if (price.min && price.max) {
        const mark = url.includes("?") ? "&" : "/?";
        url += `${mark}price_min=${price.min}&price_max=${price.max}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      const limit = category === "clothes" ? 12 : 48;
      setProducts(data.slice(0, limit));

      setPage(1);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, [category, price]);

  const totalPages = Math.ceil(products.length / perPage);
  const shownProducts = products.slice((page - 1) * perPage, page * perPage);

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="container p-5">
      <h1 className="fw-bold mb-5">Shop All Products</h1>

      <div className="row">
        <div className="col-md-3 col-lg-2">
          <Sidebar
            selectedCategory={category}
            onSelectCategory={(cat) => {
              setCategory(cat);
              setPage(1);
            }}
            onPriceChange={(min, max) => {
              setPrice({ min, max });
              setPage(1);
            }}
          />
        </div>

        <div className="col-md-9 col-lg-10">
          {shownProducts.length > 0 ? (
            <>
              <div className="row g-4">
                {shownProducts.map((p) => (
                  <div className="col-lg-4 col-md-6" key={p.id}>
                    <div className="Product shadow-sm rounded-4 border h-100">
                      <div
                        className="Product-image rounded-top-4 overflow-hidden cursor-pointer"
                        onClick={() => handleProductClick(p.id)}
                      >
                        <img
                          className="w-100 img-hover"
                          src={p.images?.[0] || "https://via.placeholder.com/300"}
                          alt={p.title}
                        />
                      </div>

                      <div className="product-caption p-3 text-center">
                        <h5 className="fw-bold">{p.title}</h5>
                        <h4 className="text-primary fw-bold mb-2">${p.price}</h4>

                        <button
                          className="btn btn-outline-primary w-100"
                          onClick={() => addToCart(p)} 
                        >
                          Add To Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-center mt-4 gap-3">
                <button
                  className="btn btn-primary"
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                >
                  Prev
                </button>

                <span className="fw-bold align-self-center">
                  Page {page} of {totalPages}
                </span>

                <button
                  className="btn btn-primary"
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            </>
          ) : (
            <div className="d-flex justify-content-center align-items-center vh-100">
              <span className="loader"></span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

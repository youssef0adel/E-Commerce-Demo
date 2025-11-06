import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { useCart } from "../contexts/CartContext"; // ✅ استخدم الكونتكست

export default function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart(); // ✅ بدل ما نستخدم LocalStorage

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        const data = await res.json();
        setProduct(data);

        // ✅ fetch related products
        const relatedRes = await fetch("https://api.escuelajs.co/api/v1/products");
        const all = await relatedRes.json();
        const filtered = all
          .filter(p => p.category?.id === data.category?.id && p.id !== data.id)
          .slice(0, 4);

        setRelated(filtered);

      } catch (error) {
        console.log("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="d-flex justify-content-center py-5">
        <Loader />
      </div>
    );

  if (!product) return <div className="alert alert-warning">Product not found</div>;

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-5">
          <img
            src={product.images?.[0] || `https://picsum.photos/seed/${product.id}/600/600`}
            alt={product.title}
            className="img-fluid rounded-4 shadow-sm"
            style={{ objectFit: "contain", maxHeight: "500px" }}
          />
        </div>

        <div className="col-md-7">
          <h3>{product.title}</h3>
          <h4 className="text-primary fw-bold">${Number(product.price).toFixed(2)}</h4>
          <p className="text-muted">{product.category?.name}</p>
          <p>{product.description}</p>

          <button
            className="btn btn-primary px-4"
            onClick={() => addToCart(product)} // ✅ كده بقى يضيف للكونتكست
          >
            Add to Cart
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-5">
          <h5>Related Products</h5>
          <div className="row g-3">
            {related.map((r) => (
              <div key={r.id} className="col-6 col-md-3">
                <div className="card h-100 shadow-sm">
                  <img
                    src={r.images?.[0] || `https://picsum.photos/seed/${r.id}/300/300`}
                    alt={r.title}
                    className="card-img-top"
                    style={{ objectFit: "contain", height: "150px" }}
                  />
                  <div className="card-body p-2">
                    <small className="d-block text-truncate">{r.title}</small>

                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <small className="text-primary">${Number(r.price).toFixed(2)}</small>

                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => addToCart(r)} // ✅ برضو شغال مع الكونتكست
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useState } from "react";

const Sidebar = ({ selectedCategory, onSelectCategory, onPriceChange }) => {
  const [categories, setCategories] = useState([]);
  const [min, setMin] = useState(10);
  const [max, setMax] = useState(1000);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.slice(0, 5)))
      .catch((err) => console.log("Error fetching categories:", err));
  }, []);

  return (
    <div className="shadow-sm border rounded-4 p-3 bg-white">
      <h5 className="fw-bold mb-4  d-flex align-items-center gap-2">
        <i className="bi bi-funnel text-primary"></i> Filters
      </h5>

      
      <div className="mb-4">
        <h6 className="fw-bold  mb-2 text-primary">Category</h6>
        <div className="d-flex flex-column gap-2 ps-2">
          <label>
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === "all"}
              onChange={() => onSelectCategory("all")}
            />{" "}
            All
          </label>

          {categories.map((cat) => (
            <label key={cat.id}>
              <input
                type="radio"
                name="category"
                value={cat.slug}
                checked={selectedCategory === cat.slug}
                onChange={() => onSelectCategory(cat.slug)}
              />{" "}
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      
      <div>
        <h6 className="fw-bold text-primary mb-2">Price</h6>
        <input
          type="range"
          className="form-range"
          min="10"
          max="1000"
          value={max}
          onChange={(e) => {
            setMax(e.target.value);
            onPriceChange(min, e.target.value);
          }}
        />
        <div className="d-flex justify-content-between mt-2">
          <input
            type="number"
            className="form-control form-control-sm w-50"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            onBlur={() => onPriceChange(min, max)}
          />
          <span className="mx-2">-</span>
          <input
            type="number"
            className="form-control form-control-sm w-50"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            onBlur={() => onPriceChange(min, max)}
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

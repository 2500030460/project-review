import React from "react";

const PriceFilter = ({ maxPrice, priceRange, setPriceRange }) => {
  return (
    <div style={{ margin: "1rem 0" }}>
      <label>Price: ₹{priceRange[0]} - ₹{priceRange[1]}</label>
      <input
        type="range"
        min="0"
        max={maxPrice}
        value={priceRange[1]}
        onChange={(e) => setPriceRange([0, Number(e.target.value)])}
        style={{ width: "100%" }}
      />
    </div>
  );
};

export default PriceFilter;
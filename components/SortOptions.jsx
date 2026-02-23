import React from "react";

const SortOptions = ({ sortOption, setSortOption }) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label>Sort by: </label>
      <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} style={{ padding: "0.3rem", marginLeft: "0.5rem" }}>
        <option value="">Default</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="rating-desc">Rating: High → Low</option>
      </select>
    </div>
  );
};

export default SortOptions;
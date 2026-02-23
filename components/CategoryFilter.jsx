import React from "react";

const CategoryFilter = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <button
        onClick={() => setSelectedCategory("All")}
        style={{
          marginRight: "0.5rem",
          padding: "0.4rem 1rem",
          borderRadius: "8px",
          border: "none",
          backgroundColor: selectedCategory === "All" ? "#007bff" : "#e0e0e0",
          color: selectedCategory === "All" ? "white" : "black",
          cursor: "pointer"
        }}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          style={{
            marginRight: "0.5rem",
            padding: "0.4rem 1rem",
            borderRadius: "8px",
            border: "none",
            backgroundColor: selectedCategory === cat ? "#007bff" : "#e0e0e0",
            color: selectedCategory === cat ? "white" : "black",
            cursor: "pointer"
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
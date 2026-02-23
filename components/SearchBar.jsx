import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        margin: "1rem 0",
        backgroundColor: "white",
        padding: "0.5rem 1rem",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <FaSearch color="#007bff" style={{ marginRight: "0.5rem" }} />
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          border: "none",
          outline: "none",
          flex: 1,
          fontSize: "1rem"
        }}
      />
    </div>
  );
};

export default SearchBar;
import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <header
      style={{
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#282c34",
        color: "white",
        borderRadius: "0 0 10px 10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
      }}
    >
      <h1 style={{ margin: 0, fontSize: "1.8rem" }}>Multi-Category Search</h1>
      <FaShoppingCart size={28} />
    </header>
  );
};

export default Header;
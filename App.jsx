import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import PriceFilter from "./components/PriceFilter";
import SortOptions from "./components/SortOptions";
import { products } from "./data/products";


function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, Math.max(...products.map(p => p.price))]);
  const [sortOption, setSortOption] = useState("");

  const categories = [...new Set(products.map(p => p.category))];

  let filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  if (sortOption === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  if (sortOption === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);
  if (sortOption === "rating-desc") filteredProducts.sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <Header />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryFilter categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      <PriceFilter maxPrice={Math.max(...products.map(p => p.price))} priceRange={priceRange} setPriceRange={setPriceRange} />
      <SortOptions sortOption={sortOption} setSortOption={setSortOption} />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
import React, { useEffect, useState } from 'react';
import HomeproductsCards from './HomeproductsCards';
import HomeproductsCategory from './HomeproductsCategory';

const HomeProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetch("products.json")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  useEffect(() => {
    fetch("categories.json")
      .then(res => res.json())
      .then(data => setCategories([{ name: "All" }, ...data]))
  }, [])

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(p => p.category === activeCategory);

  return (
    <div>
      <HomeproductsCategory
        categories={categories}
        activeCategory={activeCategory}
        onChange={setActiveCategory}
      />

      <HomeproductsCards products={filteredProducts} />
    </div>
  );
};

export default HomeProducts;

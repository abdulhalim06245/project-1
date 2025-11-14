import React from "react";

const HomeproductsCategory = ({ categories, activeCategory, onChange }) => {
  return (
    <div className="flex items-center justify-between container mx-auto px-12 py-5">
      <h2 className="text-2xl font-bold">Popular Products</h2>

      <div className="flex gap-3">
        {categories.map((category) => (
          <button
            onClick={() => onChange(category.name)}
            className={
              activeCategory === category.name
                ? "px-4 py-2 rounded-full bg-green-500 text-white font-medium"
                : "px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-green-500 hover:text-white transition"
            }
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomeproductsCategory;

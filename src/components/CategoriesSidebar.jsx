import React, { useState } from "react";

const CategoriesSidebar = ({ categories, ProductData, onCategoryClick, onProductClick }) => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const getProductsByCategory = (category) => {
    return ProductData
      ? ProductData.filter((product) => product.category === category)
      : [];
  };

  return (
    <div className="relative rounded-[5px] w-[15rem] min-h-[100vh] bg-white shadow-md">
      <p className="text-[1rem] border-b-[1px] border-blue-200 font-bold px-3 py-2 text-zinc-800">
        Categories
      </p>

      {categories.map((category, index) => (
        <div
          key={index}
          className="w-full flex justify-between items-center h-[6vh] border-b-[1px] border-blue-200 hover:bg-blue-50 transition-all duration-200 cursor-pointer relative mb-[2px]"
          onMouseEnter={() => setHoveredCategory(category)}
          onMouseLeave={() => setHoveredCategory(null)}
          onClick={() => onCategoryClick(category)}
        >
          <p className="text-[0.9rem] px-3 text-zinc-600">{category}</p>
          <span>
            <i className="ri-arrow-right-s-fill text-[1.4rem] px-4 text-zinc-400"></i>
          </span>
          {hoveredCategory === category && (
            <div className="absolute z-50 top-0 left-[100%] bg-white shadow-lg rounded-md w-[18rem] p-3 max-h-[70vh] overflow-y-auto">
              <p className="font-semibold text-zinc-700 text-sm border-b pb-1 mb-2">
                {category} Products
              </p>
              <ul className="space-y-1">
                {getProductsByCategory(category).map((prod, idx) => (
                  <li
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      onProductClick(prod.title, category);
                    }}
                    className="text-gray-600 hover:bg-blue-100 px-3 py-1 border-b-[1px] border-gray-200 text-sm hover:text-blue-500 transition cursor-pointer"
                  >
                    {prod.title}
                  </li>
                ))}
                {getProductsByCategory(category).length === 0 && (
                  <li className="text-gray-400 px-3 py-1 text-sm">No products</li>
                )}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CategoriesSidebar;

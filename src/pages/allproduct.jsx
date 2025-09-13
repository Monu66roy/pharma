import React, { useState } from "react";
import { useSelector } from "react-redux";
import CategoriesSidebar from "../components/CategoriesSidebar";
import ProductCard from "../components/ProductCard";

const AllProduct = () => {
  const [breadcrumb, setBreadcrumb] = useState(["home"]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { ProductData } = useSelector((state) => state.hero);
  const products = ProductData || [];

  const categories = [
    "Vitamin & Supplements","Aayurveda", "Anti-Biotic", "Anti-Cancer", "Anti-Coagulants", 
    "Anti-Cold", "Anti-Fungal", "Anti-Histamin / Allergy", "Anti-Hypertensive", 
    "Anti-Inflammatory", "Anti-Thyroid", "Antiseptic & Disinfectant", "Asthma",
    "Baby Food", "Baby Products", "Beauty & Cosmetic", "Cardiac",
    "Cream and Ointment", "Diabetes", "Digital Stethoscope", "Diuretics",
    "ENT Drops", "Eye and Ear", "Gastrology", "Gout", "Health and Beauty",
    "Health Kits", "Herbal", "Herbal Tea", "Hormones", "Medical Equipment",
    "Men's Care", "Neurology", "NSAIDs", "Oil", "Oral Care", "Personal Care",
    "Rehand Walking Stick", "Steroids", "Surgical Items & Equipment",
     "Women Hygiene",
  ];

  // When a category is clicked
  const handleCategoryClick = (category) => {
    setBreadcrumb(["home", category]);
    setSelectedCategory(category);
    setSelectedProduct(null);
  };

  // When a product from hover dropdown is clicked
  const handleProductClick = (product, category) => {
    setBreadcrumb(["home", category, product]);
    setSelectedCategory(category);
    setSelectedProduct(product);
  };

  // Breadcrumb click handler
  const handleBreadcrumbClick = (index) => {
    setBreadcrumb(breadcrumb.slice(0, index + 1));
    if (index === 0) {
      setSelectedCategory(null);
      setSelectedProduct(null);
    } else if (index === 1) {
      setSelectedCategory(breadcrumb[1]);
      setSelectedProduct(null);
    }
  };

  // Filter products based on selected category and/or product
  const filteredProducts = selectedProduct
    ? products.filter(
        (p) => p.category === selectedCategory && p.title === selectedProduct
      )
    : selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div className="product-container w-full min-h-screen bg-gray-50 px-4 md:px-14 py-4 flex gap-4">
      <div className="w-full flex flex-col">
        {/* Breadcrumb */}
        <p className="capitalize text-sm text-gray-500 mb-4">
          {breadcrumb.map((item, idx) => (
            <span key={idx}>
              <span
                onClick={() => handleBreadcrumbClick(idx)}
                className={`cursor-pointer hover:text-blue-500 ${
                  idx === breadcrumb.length - 1 ? "font-semibold text-blue-600" : ""
                }`}
              >
                {item}
              </span>
              {idx < breadcrumb.length - 1 && <span className="font-bold text-md"> / </span>}
            </span>
          ))}
        </p>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <CategoriesSidebar
              categories={categories}
              ProductData={products}
              onCategoryClick={handleCategoryClick}
              onProductClick={handleProductClick}
            />
          </div>
          <div className="flex-1 h-auto flex flex-col bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-zinc-800 border-b pb-2 mb-4">
              {breadcrumb[breadcrumb.length - 1]}
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Showing products for{" "}
              <span className="font-semibold text-blue-500">
                {breadcrumb[breadcrumb.length - 1]}
              </span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <ProductCard key={index} {...product} />
                ))
              ) : (
                <p className="text-gray-400 text-center col-span-full">
                  No products available
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProduct;

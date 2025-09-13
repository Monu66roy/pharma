import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Star, 
  ShoppingCart, 
  Heart,
  TrendingUp,
  Award,
  Shield,
  Zap,
  Users,
  Package,
  Truck,
  Clock,
  CheckCircle
} from 'lucide-react';

const Categories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortBy, setSortBy] = useState('name');
  const [isLoading, setIsLoading] = useState(false);

  const { ProductData } = useSelector((state) => state.hero);
  const products = ProductData || [];

  // Extract unique categories from products
  const allCategories = [...new Set(products.map(product => product.category))];
  
  // Category data with icons and descriptions
  const categoryData = [
    {
      name: "Vitamin & Supplements",
      icon: "💊",
      description: "Essential vitamins and minerals for daily health",
      productCount: products.filter(p => p.category === "Vitamin & Supplements").length,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      name: "Herbal",
      icon: "🌿",
      description: "Natural herbal remedies and supplements",
      productCount: products.filter(p => p.category === "Herbal").length,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      name: "Aayurveda",
      icon: "🧘",
      description: "Traditional Ayurvedic medicines and treatments",
      productCount: products.filter(p => p.category === "Aayurveda").length,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      name: "Anti-Biotic",
      icon: "🦠",
      description: "Antibiotic medications for bacterial infections",
      productCount: products.filter(p => p.category === "Anti-Biotic").length,
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    },
    {
      name: "Beauty & Cosmetic",
      icon: "✨",
      description: "Beauty products and cosmetic solutions",
      productCount: products.filter(p => p.category === "Beauty & Cosmetic").length,
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200"
    },
    {
      name: "Baby Products",
      icon: "👶",
      description: "Safe and gentle products for babies",
      productCount: products.filter(p => p.category === "Baby Products").length,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      name: "Diabetes",
      icon: "🩸",
      description: "Diabetes management and support products",
      productCount: products.filter(p => p.category === "Diabetes").length,
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200"
    },
    {
      name: "Cardiac",
      icon: "❤️",
      description: "Heart health and cardiovascular support",
      productCount: products.filter(p => p.category === "Cardiac").length,
      color: "from-rose-500 to-rose-600",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200"
    },
    {
      name: "Digital Stethoscope",
      icon: "🩺",
      description: "Professional medical equipment and devices",
      productCount: products.filter(p => p.category === "Digital Stethoscope").length,
      color: "from-cyan-500 to-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200"
    },
    {
      name: "Anti-Inflammatory",
      icon: "🔥",
      description: "Anti-inflammatory medications and treatments",
      productCount: products.filter(p => p.category === "Anti-Inflammatory").length,
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200"
    },
    {
      name: "Anti-Cold",
      icon: "🤧",
      description: "Cold and flu relief medications",
      productCount: products.filter(p => p.category === "Anti-Cold").length,
      color: "from-sky-500 to-sky-600",
      bgColor: "bg-sky-50",
      borderColor: "border-sky-200"
    },
    {
      name: "Anti-Fungal",
      icon: "🍄",
      description: "Fungal infection treatments and prevention",
      productCount: products.filter(p => p.category === "Anti-Fungal").length,
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200"
    }
  ];

  // Filter categories based on search
  const filteredCategories = categoryData.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const handleCategoryClick = (category) => {
    setIsLoading(true);
    setSelectedCategory(category);
    // Simulate loading
    setTimeout(() => setIsLoading(false), 500);
  };

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Authentic Products",
      description: "100% genuine pharmaceutical products"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Fast Delivery",
      description: "Free delivery on orders above NPR 5000"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Support",
      description: "Round the clock customer assistance"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Quality Assured",
      description: "All products meet quality standards"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center text-center overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700"
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 px-6 md:px-0">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-4"
          >
            Product <span className="text-yellow-300">Categories</span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto"
          >
            Explore our comprehensive range of healthcare products organized by categories for easy navigation
          </motion.p>
        </div>
        
        {/* Floating decorations */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-10 left-10 text-4xl opacity-20"
        >
          💊
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 right-20 text-3xl opacity-20"
        >
          🌿
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="absolute bottom-20 left-20 text-3xl opacity-20"
        >
          🩺
        </motion.div>
      </motion.div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-500'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="count">Sort by Product Count</option>
            </select>
          </div>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}
        >
          <AnimatePresence>
            {filteredCategories
              .sort((a, b) => {
                if (sortBy === 'count') {
                  return b.productCount - a.productCount;
                }
                return a.name.localeCompare(b.name);
              })
              .map((category, index) => (
                <motion.div
                  key={category.name}
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                  className={`bg-white rounded-xl shadow-sm border ${category.borderColor} overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group`}
                  onClick={() => handleCategoryClick(category)}
                >
                  {viewMode === 'grid' ? (
                    // Grid View
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl">{category.icon}</span>
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-medium">
                          {category.productCount} products
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Link
                          to={`/shop/products?category=${encodeURIComponent(category.name)}`}
                          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                        >
                          View Products
                          <motion.div
                            initial={{ x: 0 }}
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.2 }}
                          >
                            →
                          </motion.div>
                        </Link>
                        <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${category.color}`}></div>
                      </div>
                    </div>
                  ) : (
                    // List View
                    <div className="p-6 flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-4xl">{category.icon}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                            {category.name}
                          </h3>
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-medium">
                            {category.productCount} products
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {category.description}
                        </p>
                        <Link
                          to={`/shop/products?category=${encodeURIComponent(category.name)}`}
                          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                        >
                          View Products
                          <motion.div
                            initial={{ x: 0 }}
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.2 }}
                          >
                            →
                          </motion.div>
                        </Link>
                      </div>
                      <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${category.color}`}></div>
                    </div>
                  )}
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No categories found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search terms</p>
            <button
              onClick={() => setSearchTerm('')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Search
            </button>
          </motion.div>
        )}

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{allCategories.length}</div>
              <div className="text-blue-100">Total Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{products.length}</div>
              <div className="text-blue-100">Total Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Customer Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Authentic Products</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Categories;
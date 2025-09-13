import React, { useEffect, useRef, useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import Favorites from './Favorites'
import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Bell, 
  User, 
  ShoppingCart, 
  Heart, 
  LogOut, 
  Settings, 
  Package,
  Truck,
  Clock,
  Shield,
  CheckCircle,
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react'

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [searchItem, setSearchItem] = useState("");
  const [isfav, setIsfav] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const navRef = useRef(null)
  const mobileMenuRef = useRef(null)
  const searchRef = useRef(null)
  const location = useLocation()

  const favoriteCount = useSelector((state) => state.wishlist.items.length);
  const { ProductData } = useSelector((state) => state.hero);
  const products = ProductData || [];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Search suggestions
  useEffect(() => {
    if (searchItem.length > 2) {
      const suggestions = products
        .filter(product => 
          product.title.toLowerCase().includes(searchItem.toLowerCase()) ||
          product.category.toLowerCase().includes(searchItem.toLowerCase())
        )
        .slice(0, 5);
      setSearchSuggestions(suggestions);
      setShowSearchSuggestions(true);
    } else {
      setSearchSuggestions([]);
      setShowSearchSuggestions(false);
    }
  }, [searchItem, products]);

  const handleSearchSubmit = (e) => {
    e?.preventDefault?.()
    console.log("Searching for:", searchItem)
    setShowSearchSuggestions(false);
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchItem(suggestion.title);
    setShowSearchSuggestions(false);
    // Navigate to products page with search
    window.location.href = `/shop/products?search=${encodeURIComponent(suggestion.title)}`;
  }

  const toggleMobile = () => setIsMobileOpen(prev => !prev)
  const closeMobile = () => setIsMobileOpen(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      const navEl = navRef.current
      const mobileEl = mobileMenuRef.current
      const searchEl = searchRef.current
      const clickedInsideNav = navEl && navEl.contains(event.target)
      const clickedInsideMobile = mobileEl && mobileEl.contains(event.target)
      const clickedInsideSearch = searchEl && searchEl.contains(event.target)

      if (!clickedInsideNav && openDropdown) setOpenDropdown(null)
      if (!clickedInsideMobile && isMobileOpen && !clickedInsideNav) setIsMobileOpen(false)
      if (!clickedInsideSearch && showSearchSuggestions) setShowSearchSuggestions(false)
      if (!clickedInsideNav && showNotifications) setShowNotifications(false)
      if (!clickedInsideNav && showUserMenu) setShowUserMenu(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setIsMobileOpen(false)
        setShowSearchSuggestions(false)
        setShowNotifications(false)
        setShowUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileOpen, openDropdown, showSearchSuggestions, showNotifications, showUserMenu])

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  // Close mobile menu when route changes
  useEffect(() => {
    closeMobile();
  }, [location.pathname]);

  const handleDropdownKeyDown = (event, label) => {
    const isOpen = openDropdown === label
    if (['Enter', ' '].includes(event.key)) {
      event.preventDefault()
      setOpenDropdown(isOpen ? null : label)
      if (!isOpen) requestAnimationFrame(() => {
        const menu = event.currentTarget?.parentElement?.querySelector('[data-dropdown-content="true"] a')
        menu?.focus?.()
      })
    }
    if (event.key === 'Escape') {
      setOpenDropdown(null)
      event.currentTarget?.focus?.()
    }
    if (event.key === 'ArrowDown' && !isOpen) {
      setOpenDropdown(label)
      requestAnimationFrame(() => {
        const menu = event.currentTarget?.parentElement?.querySelector('[data-dropdown-content="true"] a')
        menu?.focus?.()
      })
    }
    if (event.key === 'ArrowUp' && isOpen) setOpenDropdown(null)
  }

  const menuItems = [
    { label: 'Home', href: '/' },
    {
      label: 'Shop',
      href: '/shop',
      children: [
        { label: 'All Products', href: '/shop/products' },
        { label: 'Categories', href: '/shop/categories' },
      ],
    },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { 
        label: 'Labs Test',
        href: '/lab-test',
      children:[
        { label: 'All Test', href: '/lab-test/all-test' },
        { label: 'Health package', href: '/lab-test/health-package' },
        ] },
    {
      label: 'Health Insights',
      href: '/health-insights',
      children: [
        { label: 'Blog Articals', href: '/health-insights/blog-articals' },
        { label: 'Chronic Conditions', href: '/health-insights/chronic-Conditions' },
      ],
    },
  ]

  const notifications = [
    {
      id: 1,
      title: "Order Shipped",
      message: "Your order #12345 has been shipped",
      time: "2 hours ago",
      type: "success"
    },
    {
      id: 2,
      title: "New Product Available",
      message: "Check out our new vitamin supplements",
      time: "1 day ago",
      type: "info"
    },
    {
      id: 3,
      title: "Special Offer",
      message: "20% off on all herbal products",
      time: "2 days ago",
      type: "offer"
    }
  ];

  const userMenuItems = [
    { label: 'Profile', icon: User, href: '/profile' },
    { label: 'Orders', icon: Package, href: '/orders' },
    { label: 'Settings', icon: Settings, href: '/settings' },
    { label: 'Sign Out', icon: LogOut, href: '/signout', danger: true }
  ];

  return (
    <>
      {/* Top Info Bar */}
      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-blue-600 to-indigo-600 w-full h-9 flex items-center justify-between px-4 sm:px-6 text-white text-xs"
      >
        <div className="left-10 relative hidden md:flex items-center gap-4">
          <span className="flex items-center gap-1"><i className="ri-phone-line"></i> +9779827892011</span>
          <span className="hidden lg:flex items-center gap-1"><i className="ri-time-line"></i> Mon - Sat : 9am - 8pm</span>
        </div>
        <p className="text-[10px] font-medium truncate mx-auto md:mx-0">
          Earn rewards with every purchase. Free delivery above NPR 5000.
        </p>
        <div className="flex relative right-10 items-center gap-4">
          <button className="flex items-center gap-1 hover:text-yellow-300 transition" aria-label="Get the app" type="button">
            <i className="ri-smartphone-line"></i> <span className="hidden sm:inline">Get App</span>
          </button>
          <button className="flex items-center gap-1 hover:text-yellow-300 transition" aria-label="Find a store" type="button">
            <i className="ri-map-pin-line"></i> <span className="hidden sm:inline">Store</span>
          </button>
        </div>
      </motion.div>

      {/* Navbar */}
      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`bg-white w-full sticky top-0 z-50 shadow-sm border-b border-gray-100 transition-all duration-300 ${
          isScrolled ? 'shadow-lg' : ''
        }`}
      >
        <nav ref={navRef} className="max-w-8xl mx-auto grid grid-cols-2 md:grid-cols-3 items-center h-20 px-4 sm:px-6 relative">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="justify-self-start relative left-10 text-3xl font-extrabold tracking-tight text-gray-900 hover:text-blue-600 transition"
            aria-label="Go to homepage"
            onClick={closeMobile}
            type="button"
          >
            Phar<span className="text-blue-600">ma</span>
          </motion.button>

          {/* Search */}
          <div ref={searchRef} className="relative">
            <form onSubmit={handleSearchSubmit} className='search-bar hidden md:flex md:w-[40vw] h-[6.8vh] justify-end items-center overflow-hidden border border-gray-300 rounded-full'>
            <i className="ri-search-line w-[20px] ml-2 text-gray-400"></i> 
            <input
              type="text"
              placeholder="Search here . . ."
              className='w-full border-none focus:outline-none'
              onChange={(e)=>{setSearchItem(e.target.value)}}
              value={searchItem}
              aria-label="Search products"
                onFocus={() => setShowSearchSuggestions(true)}
            />
            <button
                className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-5 w-[100px] rounded-full h-full flex items-center justify-center transition-colors"
              type="submit"
              aria-label="Search"
            >
              <i className="ri-search-line text-lg"></i>
            </button>
          </form>

            {/* Search Suggestions */}
            <AnimatePresence>
              {showSearchSuggestions && searchSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto"
                >
                  {searchSuggestions.map((suggestion, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full p-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-gray-500" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{suggestion.title}</div>
                        <div className="text-sm text-gray-500">{suggestion.category}</div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Icons */}
          <ul className="flex items-center gap-2 sm:gap-3 text-gray-700 justify-self-end relative right-10">
            {/* Notifications */}
            <li className="relative">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 rounded-full hover:bg-gray-100 hover:text-blue-600 transition" 
                aria-label="Notifications" 
                type="button" 
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="w-6 h-6" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] text-[10px] bg-red-500 text-white rounded-full px-1 leading-4 text-center">
                  {notifications.length}
                </span>
              </motion.button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                  >
                    <div className="p-3 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-800">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((notification, index) => (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.type === 'success' ? 'bg-green-500' :
                              notification.type === 'info' ? 'bg-blue-500' : 'bg-yellow-500'
                            }`}></div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-800">{notification.title}</div>
                              <div className="text-sm text-gray-600">{notification.message}</div>
                              <div className="text-xs text-gray-400 mt-1">{notification.time}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Favorites */}
            <li>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 rounded-full hover:bg-gray-100 hover:text-blue-600 transition" 
                aria-label="Favorites" 
                type="button" 
                onClick={() => setIsfav(!isfav)}
              >
                <Heart className="w-6 h-6" />
                {favoriteCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] text-[10px] bg-red-500 text-white rounded-full px-1 leading-4 text-center"
                  >
                    {favoriteCount}
                  </motion.span>
                )}
              </motion.button>
            </li>

            {/* Cart */}
            <li>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 rounded-full hover:bg-gray-100 hover:text-blue-600 transition" 
                aria-label="Cart" 
                type="button"
              >
                <ShoppingCart className="w-6 h-6" />
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] text-[10px] bg-blue-600 text-white rounded-full px-1 leading-4 text-center"
                >
                  3
                </motion.span>
              </motion.button>
            </li>

            {/* User Menu */}
            <li className='relative'>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-2 py-1.5 rounded-full hover:bg-gray-100 hover:text-blue-600 transition flex items-center gap-2" 
                aria-label="Account" 
                type="button"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <User className="w-6 h-6" />
                <span className="hidden md:inline text-sm font-semibold">Account</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </motion.button>

              {/* User Dropdown */}
              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                  >
                    <div className="p-3 border-b border-gray-100">
                      <div className="font-semibold text-gray-800">Welcome back!</div>
                      <div className="text-sm text-gray-500">Manage your account</div>
                    </div>
                    <div className="py-1">
                      {userMenuItems.map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            to={item.href}
                            className={`flex items-center gap-3 px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                              item.danger ? 'text-red-600 hover:text-red-700' : 'text-gray-700'
                            }`}
                          >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Mobile Menu Button */}
            <li className="md:hidden">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMobile} 
                aria-label="Toggle menu" 
                aria-expanded={isMobileOpen} 
                className="p-2 hover:text-blue-600 transition" 
                type="button"
              >
                {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </li>
          </ul>
        </nav>

        {/* Desktop Menu */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden md:block bg-white border-t border-b border-gray-100"
        >
          <ul role="menubar" className="relative max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 lg:gap-4 h-12 text-gray-800 font-medium">
            {menuItems.map((item) => (
              <li key={item.label} className="relative">
                {!item.children ? (
                  <Link to={item.href} role="menuitem" className="inline-block px-3 py-2 rounded-md hover:bg-gray-50 hover:text-blue-700 transition">
                    {item.label}
                  </Link>
                ) : (
                  <div
                    className="group inline-flex items-center gap-1 cursor-pointer select-none px-3 py-2 hover:bg-gray-50"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    role="button"
                    tabIndex={0}
                    aria-haspopup="true"
                    aria-expanded={openDropdown === item.label}
                    onKeyDown={(e) => handleDropdownKeyDown(e, item.label)}
                  >
                    <span className="hover:text-blue-700 transition">{item.label}</span>
                    <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-blue-700 transition-transform group-hover:rotate-180" />
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ 
                        opacity: openDropdown === item.label ? 1 : 0,
                        y: openDropdown === item.label ? 0 : -10
                      }}
                      transition={{ duration: 0.2 }}
                      data-dropdown-content="true"
                      className={`absolute left-0 top-full mt-1 w-60 bg-white rounded-lg shadow-lg ring-1 ring-black/5 z-50 overflow-hidden`}
                    >
                      <ul className="py-2">
                        {item.children.map((child, index) => (
                          <motion.li 
                            key={child.label}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className='hover:bg-gray-100 hover:text-blue-700 transition'
                          >
                            <Link to={child.href} className="w-full flex h-[40px] justify-center items-center text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-700" role="menuitem">
                              {child.label}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Mobile Menu */}
        <AnimatePresence>
        {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              ref={mobileMenuRef} 
              className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
            <div className="px-4 py-4">
              <form onSubmit={handleSearchSubmit} className='w-full flex items-center overflow-hidden border border-gray-300 bg-white rounded-[10px] px-3 py-1.5 mb-3'>
                <i className="ri-search-line w-[20px] text-gray-400 mr-3"></i>
                <input
                  type="text"
                  placeholder="Search..."
                  className='w-full py-2 px-3 border-none focus:outline-none'
                  onChange={(e) => setSearchItem(e.target.value)}
                  value={searchItem}
                  aria-label="Search products"
                />
                <button type='submit' className='w-[100px] cursor-pointer bg-blue-500 h-[36px] rounded-[10px] text-white flex items-center justify-center hover:bg-blue-600 transition'>
                  <i className="ri-search-line text-white mr-2"></i>
                </button>
              </form>
              <ul className="space-y-1">
                  {menuItems.map((item, index) => (
                    <motion.li 
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                    {!item.children ? (
                      <Link to={item.href} onClick={closeMobile} className="flex items-center justify-between px-2 py-2 rounded-md hover:bg-gray-50">
                        <span>{item.label}</span>
                          <ChevronRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <details className="group">
                        <summary className="flex items-center justify-between px-2 py-2 rounded-md cursor-pointer hover:bg-gray-50">
                          <span>{item.label}</span>
                            <ChevronDown className="w-4 h-4 transition group-open:rotate-180" />
                        </summary>
                        <ul className="pl-4 py-1">
                            {item.children.map((child, childIndex) => (
                              <motion.li 
                                key={child.label}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: childIndex * 0.05 }}
                              >
                              <Link to={child.href} onClick={closeMobile} className="block px-2 py-2 rounded-md hover:bg-gray-50 text-sm">
                                {child.label}
                              </Link>
                              </motion.li>
                          ))}
                        </ul>
                      </details>
                    )}
                    </motion.li>
                ))}
              </ul>
            </div>
            </motion.div>
        )}
        </AnimatePresence>
      </motion.div>

      {isfav && <Favorites onClose={() => setIsfav(false)} />}
    </>
  )
}

export default Navbar

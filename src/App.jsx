import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/index';
import About from './pages/about';
import Contact from './pages/contact';
import LAB from './pages/labstest';
import SignIn from './pages/signin';
import Product from './pages/allproduct';
import Categories from './pages/categories';
import HealthPackage from "./pages/healthPackage";
import ChronicConditions from './pages/chronicConditions'
import BlogArticles from './pages/blogArticles'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'

const AppLayout = ({ children }) => {
  const location = useLocation();
  const hideLayout = location.pathname === "/signin";

  return (
    <>
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
    </>
  )
}

const App = () => {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/lab-test/all-test" element={<LAB />} />
          <Route path="/shop/products" element={<Product />} />
          <Route path="/shop/categories" element={<Categories />} />
          <Route path="/health-insights/blog-articals" element={<BlogArticles />} />
          <Route path="/lab-test/health-package" element={<HealthPackage />} />
          <Route path="/health-insights/chronic-Conditions" element={<ChronicConditions />} />
        </Routes>
      </AppLayout>
    </Router>
  )
}

export default App

import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import WalkthroughScreen from "./components/WalkthroughScreen";

import Home from "./pages/Home";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import ProductsIndex from "./pages/ProductsIndex";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import ContactPage from "./pages/ContactPage";
import AdminPanel from "./pages/AdminPanel";
import NotFound from "./pages/NotFound";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

function Layout() {
  const location = useLocation();
  const [showWalkthrough, setShowWalkthrough] = useState(true);

  // Check if walkthrough has been shown before
  useEffect(() => {
    const hasSeenWalkthrough = sessionStorage.getItem('hasSeenWalkthrough');
    if (hasSeenWalkthrough) {
      setShowWalkthrough(false);
    }
  }, []);

  const handleWalkthroughComplete = () => {
    setShowWalkthrough(false);
    sessionStorage.setItem('hasSeenWalkthrough', 'true');
  };

  // Hide navbar/footer on login/signup/admin (optional for admin)
  const hideNavAndFooter =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen">
      {showWalkthrough && <WalkthroughScreen onComplete={handleWalkthroughComplete} />}

      {!hideNavAndFooter && <Navbar />}

      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />

          {/* Products */}
          <Route path="/products" element={<ProtectedRoute><ProductsIndex /></ProtectedRoute>} />
          <Route path="/products/:category" element={<ProtectedRoute><ProductsPage /></ProtectedRoute>} />
          <Route path="/products/:category/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />

          {/* Cart */}
          <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />

          {/* Contact */}
          <Route path="/contact" element={<ProtectedRoute><ContactPage /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!hideNavAndFooter && <Footer />}
    </div>
  );
}

import { ProductProvider } from "./context/ProductContext";

// ...

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ProductProvider>
          <BrowserRouter>
            <Layout />
          </BrowserRouter>
        </ProductProvider>
      </CartProvider>
    </AuthProvider>
  );
}

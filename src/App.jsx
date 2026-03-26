import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import CartModal from "./components/CartModal";
import LoginModal from "./components/LoginModal";
import SignupModal from "./components/SignupModal";
import "./App.css";

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  const openLogin = () => {
    setLoginOpen(true);
    setSignupOpen(false);
  };
  const closeLogin = () => setLoginOpen(false);

  const openSignup = () => {
    setSignupOpen(true);
    setLoginOpen(false);
  };
  const closeSignup = () => setSignupOpen(false);

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar
            onCartOpen={openCart}
            onLoginOpen={openLogin}
            onSignupOpen={openSignup}
          />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
          <Footer />
          <CartModal isOpen={cartOpen} onClose={closeCart} />
          <LoginModal
            isOpen={loginOpen}
            onClose={closeLogin}
            onSwitchToSignup={openSignup}
          />
          <SignupModal
            isOpen={signupOpen}
            onClose={closeSignup}
            onSwitchToLogin={openLogin}
          />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;

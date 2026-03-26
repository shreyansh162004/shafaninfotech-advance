import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, User, LogIn } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import shafahnLogo from "../assets/shafan logo.jpg";

const Navbar = ({ onCartOpen, onLoginOpen, onSignupOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { getCartCount } = useCart();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
  ];

  return (
    <motion.nav
      className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
        >
          <Link to="/">
            <img
              src={shafahnLogo}
              alt="Shafan Infotech"
              className="h-12 w-12 object-contain rounded-full shadow-md glow-cyan"
            />
          </Link>
          <Link to="/">
            <span className="hidden md:inline font-display text-lg bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Shafan Infotech
            </span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <motion.div key={link.name} whileHover={{ y: -2 }}>
              <Link
                to={link.href}
                className="text-gray-700 hover:text-cyan-600 transition-colors font-accent text-sm"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Buttons - Desktop */}
        <div className="hidden md:flex gap-3 items-center">
          <motion.button
            onClick={onCartOpen}
            className="relative p-2 text-gray-700 hover:text-cyan-600 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            <ShoppingCart size={20} />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </motion.button>
          <motion.button
            onClick={onLoginOpen}
            className="px-4 py-2 rounded-xl font-semibold transition-all duration-300 bg-gray-100 text-gray-700 hover:bg-gray-200 inline-flex items-center gap-2 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            <LogIn size={18} />
            Login
          </motion.button>
          <motion.button
            onClick={onSignupOpen}
            className="px-4 py-2 rounded-xl font-semibold transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700 inline-flex items-center gap-2 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            <User size={18} />
            Sign Up
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <motion.button
            onClick={onCartOpen}
            className="relative p-2 text-gray-700 hover:text-cyan-600 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            <ShoppingCart size={20} />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </motion.button>
          <button
            className="flex flex-col gap-1.5 focus:outline-none"
            onClick={toggleMenu}
          >
            <div
              className={`w-6 h-0.5 bg-gray-900 transition-transform ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-gray-900 transition-opacity ${
                isOpen ? "opacity-0" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-gray-900 transition-transform ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/30"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <motion.div key={link.name} whileHover={{ x: 4 }}>
                <Link
                  to={link.href}
                  className="text-gray-700 hover:text-cyan-600 font-medium transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <div className="flex gap-3 pt-2 flex-col">
              <motion.button
                onClick={() => {
                  onLoginOpen();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center p-3 rounded-xl transition-all duration-300 bg-gray-100 text-gray-700 hover:bg-gray-200 font-semibold"
                whileTap={{ scale: 0.95 }}
              >
                <LogIn size={18} />
                <span className="ml-2">Login</span>
              </motion.button>
              <motion.button
                onClick={() => {
                  onSignupOpen();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center p-3 rounded-xl transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700 font-semibold"
                whileTap={{ scale: 0.95 }}
              >
                <User size={18} />
                <span className="ml-2">Sign Up</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    else document.removeEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <header className="border-b border-gray-200 bg-white shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.jpg" alt="logo" className="h-12 w-12 rounded-full" />
          <span className="text-xl font-semibold text-gray-800">Phaton</span>
        </Link>

        <div className="hidden md:flex flex-1 justify-center">
          <div className="flex items-center w-full max-w-xl bg-gray-100 rounded-full px-4 py-2 gap-3 shadow-sm">
            <FiSearch className="w-5 h-5 text-gray-700 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search on the go"
              className="flex-1 bg-transparent outline-none placeholder-gray-500 text-sm text-gray-800"
            />
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-3 flex-shrink-0">
          <Link
            to="/about"
            className="text-sm border border-gray-300 px-3 md:px-4 py-2 rounded-full hover:border-gray-400 hover:text-blue-500 transition whitespace-nowrap"
          >
            About Us
          </Link>
          <Link
            to="/products"
            className="text-sm bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Products
          </Link>
          <Link
            to="/cart/checkout"
            className="text-sm bg-purple-500 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition"
          >
            Cart
          </Link>
          <Link
            to="/signup"
            className="text-sm border border-gray-300 px-3 md:px-4 py-2 rounded-full hover:border-gray-400 hover:text-blue-500 transition whitespace-nowrap"
          >
            Sign Up
          </Link>
        </nav>

        <button className="md:hidden text-gray-700 text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setMenuOpen(false)}
            ></motion.div>

            <motion.div
              ref={menuRef}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 w-3/4 sm:w-1/2 h-full bg-white border-r border-gray-200 shadow-lg px-6 py-8 z-50"
            >
              <div className="space-y-4">
                <Link
                  to="/about"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full border border-gray-400 text-gray-800 py-2 rounded-full font-medium text-center"
                >
                  About Us
                </Link>
                <Link
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full bg-blue-500 text-white py-2 rounded-full font-medium text-center"
                >
                  Products
                </Link>
                <Link
                  to="/cart/checkout"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full bg-purple-500 text-white py-2 rounded-full font-medium text-center"
                >
                  Cart
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full border border-gray-400 text-gray-800 py-2 rounded-full font-medium text-center"
                >
                  Sign Up
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

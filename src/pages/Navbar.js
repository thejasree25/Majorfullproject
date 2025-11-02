import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user } = useAuth() || {}; // fallback to prevent crash

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2"
        >
          🍴 <span>Food Review</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex space-x-6">
          <Link
            to="/"
            className="text-white hover:text-yellow-200 font-medium transition-colors"
          >
            Home
          </Link>
          <Link
            to="/explore"
            className="text-white hover:text-yellow-200 font-medium transition-colors"
          >
            Explore
          </Link>

          {user ? (
            <>
              <Link
                to="/profile"
                className="text-white hover:text-yellow-200 font-medium transition-colors"
              >
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-yellow-100 transition-all"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="border-2 border-white text-white px-4 py-2 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-all"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Placeholder (optional future expansion) */}
      <div className="md:hidden text-center text-white py-2 text-sm bg-orange-500 shadow-inner">
        <p>🍕 Welcome to Food Review</p>
      </div>
    </nav>
  );
}

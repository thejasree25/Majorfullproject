import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-100">
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-center px-6 py-12 md:py-20 relative overflow-hidden">
        {/* Background decorative blur circles */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-40 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse" />

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 mb-4 drop-shadow-sm">
          Discover the Best Dishes 🍕
        </h1>

        <p className="text-gray-600 text-base sm:text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
          Explore mouthwatering meals, honest reviews, and the ultimate food experience — all in one place.
        </p>

        {/* Food Image */}
        <div className="relative group">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
            alt="Delicious Food"
            className="rounded-3xl shadow-xl w-full max-w-3xl transform group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
        </div>

        {/* Get Started Button */}
        <Link
          to="/explore"
          className="mt-10 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold px-10 py-3 rounded-full shadow-lg hover:from-orange-600 hover:to-red-600 transform hover:-translate-y-1 transition-all duration-300"
        >
          Get Started →
        </Link>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-600 to-red-500 text-white text-center py-5 mt-auto shadow-inner">
        <p className="text-sm tracking-wide">
          © 2025 <span className="font-semibold">Food Review Portal</span> | Designed with ❤️ using{" "}
          <span className="font-bold">Tailwind CSS</span>
        </p>
      </footer>
    </div>
  );
}

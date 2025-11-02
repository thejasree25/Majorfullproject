import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { motion } from "framer-motion"; // for smooth animations

export default function Reviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    }
    fetchReviews();
  }, []);

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "";
    const diff = Math.floor((Date.now() - timestamp.toDate()) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hrs ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        🌟 What Our Foodies Say
      </h1>

      {reviews.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No reviews yet. Be the first to share!</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {reviews.map((r, index) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 transition-all"
            >
              {/* Header: Avatar + Name + Rating */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                    {r.userEmail?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="font-semibold text-gray-800">
                    {r.userEmail || "Anonymous"}
                  </span>
                </div>
                <div className="flex">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-500 text-lg">★</span>
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-sm leading-relaxed">{r.text}</p>

              {/* Footer: Time */}
              <p className="text-gray-400 text-xs mt-3">{formatDate(r.createdAt)}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

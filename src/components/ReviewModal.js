import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { collection, addDoc, serverTimestamp, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

export default function ReviewModal({ item, onClose }) {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  async function submitReview() {
    if (!user) { alert("Login required"); return; }
    await addDoc(collection(db, "reviews"), {
      userId: user.uid,
      userEmail: user.email,
      itemId: item.id,
      rating,
      text,
      createdAt: serverTimestamp(),
    });
    // remove from user list
    await deleteDoc(doc(db, "userLists", user.uid, "items", item.id));
    alert("Thanks for your review!");
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-lg font-semibold mb-2">Review: {item.title}</h2>
        <div className="mb-2">
          <label>Rating</label>
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="ml-2">
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <textarea className="w-full p-2 border" rows="4" placeholder="Write your review..." value={text} onChange={(e)=>setText(e.target.value)} />
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
          <button onClick={submitReview} className="px-3 py-1 bg-blue-600 text-white rounded">Submit</button>
        </div>
      </div>
    </div>
  );
}

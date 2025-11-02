import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function ItemCard({ item }) {
  const { user } = useAuth();

  async function addToMyList() {
    if (!user) {
      alert("Please login to add to your list.");
      return;
    }
    // store under userLists/{uid}/items/{itemId}
    await setDoc(doc(db, "userLists", user.uid, "items", item.id), {
      title: item.title,
      imageUrl: item.imageUrl,
      addedAt: new Date()
    });
    alert("Added to your list!");
  }

  return (
    <div className="border rounded overflow-hidden shadow">
      <img src={item.imageUrl} alt={item.title} className="h-48 w-full object-cover"/>
      <div className="p-4">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm">{item.description}</p>
        <div className="mt-3 flex gap-2">
          <a href={item.projectLink} target="_blank" rel="noreferrer" className="px-3 py-1 border rounded">Open Project</a>
          <button onClick={addToMyList} className="px-3 py-1 bg-blue-600 text-white rounded">Add to my list</button>
        </div>
      </div>
    </div>
  );
}

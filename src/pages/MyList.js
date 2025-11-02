import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import ReviewModal from "../components/ReviewModal";

export default function MyList() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!user) return;
    async function fetchList() {
      const snap = await getDocs(collection(db, "userLists", user.uid, "items"));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setItems(list);
    }
    fetchList();
  }, [user]);

  async function removeItem(itemId) {
    await deleteDoc(doc(db, "userLists", user.uid, "items", itemId));
    setItems(items.filter((i) => i.id !== itemId));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-100 px-6 py-10">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
        🍽️ My Favorite List
      </h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-600">
          <p className="text-lg mb-2">😋 You haven’t added any items yet!</p>
          <p className="text-sm">
            Browse dishes on the <span className="font-semibold text-orange-600">Home</span> page and add them to your list.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <div
              key={it.id}
              className="bg-white border border-orange-100 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              {it.imageUrl && (
                <img
                  src={it.imageUrl}
                  alt={it.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-5 flex flex-col justify-between h-full">
                <div>
                  <p className="text-lg font-semibold text-gray-800 mb-2">
                    {it.title}
                  </p>
                  {it.description && (
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {it.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex justify-between gap-2">
                  <button
                    onClick={() => setSelected(it)}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all"
                  >
                    ✅ Mark as Eaten
                  </button>
                  <button
                    onClick={() => removeItem(it.id)}
                    className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg font-medium hover:bg-red-200 transition-all"
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <ReviewModal item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

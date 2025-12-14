/* eslint-disable @typescript-eslint/no-explicit-any */
// src/pages/Wishlist/WishlistPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Pagination from "../../components/Pagination";
import { API_BASE } from "../../context/utils";
import { useWishlist } from "../Wishlist/WishlistContext"; // ✅

interface WishlistItem {
  id: number;
  course: {
    id: number;
    name: string;
    image: string;
    fees: string | number;
  };
}

const WishlistPage: React.FC = () => {
  const [wishlistData, setWishlistData] = useState<WishlistItem[]>([]);
  const { toggleWishlist } = useWishlist(); // ✅ نستخدم context
  const navigate = useNavigate();

  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch(`${API_BASE}/wishlist`, {
        headers: { Authorization: `Bearer_${token}` },
      });
      const data = await res.json();
      setWishlistData(data.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch wishlist ❗", { position: "top-center" });
    }
  };

  const removeFromWishlist = async (item: WishlistItem) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(`${API_BASE}/wishlist/course/${item.course.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer_${token}` },
      });

      if (res.ok) {
        // ✅ نشيل من state المحلي
        setWishlistData((prev) => prev.filter((w) => w.course.id !== item.course.id));
        // ✅ ونشيل من context عشان يتحدث القلب في CoursesList
        toggleWishlist({ ...item.course } as any);
        toast.info("Removed from wishlist ❌", { position: "top-center" });
      } else {
        const err = await res.json();
        toast.error(err.message || "Failed to remove ❗", { position: "top-center" });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove ❗", { position: "top-center" });
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="mx-auto p-6 -mt-10 bg-[#E7F3F9] w-screen h-32 flex flex-col items-center justify-center text-black bg-cover bg-center">
        <h1 className="text-2xl font-bold mb-2">
          My Wishlist ({wishlistData.length})
        </h1>
        <p>wishList</p>
      </div>

      <div className="mt-32 container mx-auto px-6">
        {wishlistData.length === 0 ? (
          <p className="text-gray-600">مفيش كورسات في الـ wishlist لسه.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistData.map((item) => (
              <div
                key={item.course.id}
                className="bg-white rounded-lg border p-2 shadow-sm relative"
              >
                <div className="relative">
                  <img
                    src={item.course.image}
                    alt={item.course.name}
                    className="rounded-lg mb-4 w-full h-40 object-cover"
                  />
                  <button
                    onClick={() => removeFromWishlist(item)}
                    className="absolute top-2 right-2 p-1 rounded-full"
                  >
                    <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                  </button>
            
                </div>

                <h3 className="font-bold text-lg">{item.course.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{item.course.fees}$</p>

                <div className="flex justify-between items-center mt-4 border-t border-gray-200 w-full mb-3 pt-3">
                  <button
                    onClick={() => navigate(`/courses/${item.course.id}`)}
                    className="w-[50%] ml-2 font-semibold text-[#3B99CC] bg-[#3B99CC1F] px-2 sm:px-6 py-2 rounded shadow-sm"
                  >
                    View Details
                  </button>
                  <span className="font-bold text-[#3B99CC]">
                    ${item.course.fees}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Pagination />
    </div>
  );
};

export default WishlistPage;

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import axios from "axios";
import { type Course } from "../../types";
import { API_BASE } from "../../context/utils";
import { toast } from "react-toastify";

interface WishlistContextType {
  wishlist: Course[];
  toggleWishlist: (course: Course) => Promise<void>;
  fetchWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<Course[]>([]);
  const token = localStorage.getItem("token")?.trim();

  // ✅ Fetch wishlist from server
  const fetchWishlist = async () => {
    if (!token) {
      console.warn("⚠️ No token found, skipping wishlist fetch.");
      return;
    }

    try {
      console.log("🔑 Token before fetch:", token);
      const res = await axios.get(`${API_BASE}/wishlist`, {
        headers: {
          Authorization: `Bearer_${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log("✅ Wishlist data:", res.data);
      setWishlist(res.data.data || []);
      localStorage.setItem("wishlist", JSON.stringify(res.data.data || []));
    } catch (err: any) {
      if (err.response?.status === 401) {
        // toast.error("Unauthorized! Please login again.", { position: "top-center" });
        localStorage.removeItem("token");
      } else {
        toast.error("Failed to fetch wishlist ❗", { position: "top-center" });
      }
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // ✅ Toggle wishlist item with server sync
  const toggleWishlist = async (course: Course) => {
    if (!token) {
      toast.error("You must login first!", { position: "top-center" });
      return;
    }

    try {
      const isInWishlist = wishlist.some((c) => c.id === course.id);
console.log(course.id)
      if (isInWishlist) {
        // DELETE from server
        const res = await axios.delete(`${API_BASE}/wishlist/${course.id}`, {
          headers: { Authorization: `Bearer_${token}` },
        });

        if (res.status === 200) {
          const updated = wishlist.filter((c) => c.id !== course.id);
          setWishlist(updated);
          toast.info("Removed from wishlist ❌", { position: "top-center" });
          localStorage.setItem("wishlist", JSON.stringify(updated));
        }
      } else {
        // POST to server فقط لو مش موجود
        const res = await axios.post(
          `${API_BASE}/wishlist/${course.id}`,
          { courseId: course.id },
          { headers: { Authorization: `Bearer_${token}` } }
        );

        if (res.status === 200) {
          const updated = [...wishlist, course];
          setWishlist(updated);
          toast.success("Added to wishlist ✅", { position: "top-center" });
          localStorage.setItem("wishlist", JSON.stringify(updated));
        }
      }
    } catch (err: any) {
      if (err.response?.status === 409) {
        // الكورس موجود بالفعل
        toast.info("Already in wishlist ✅", { position: "top-center" });
      } else {
        console.error("Wishlist API error:", err.response?.data || err.message);
        toast.error("Something went wrong ❗", { position: "top-center" });
      }
    }
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, fetchWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context)
    throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
};

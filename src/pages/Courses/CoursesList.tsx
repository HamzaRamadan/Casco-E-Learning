// src/components/CoursesList.tsx
import React, { useEffect, useState, useContext } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "../Wishlist/WishlistContext";
// import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../../context/utils";
import type { Course } from "../../types";
import { LanguageContext } from "../../context/LanguageContext";

const CoursesList: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const { wishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const { lang } = useContext(LanguageContext)!;

  const translations = {
    en: {
      loading: "Loading courses...",
      noCourses: "No Courses Found",
      mustLogin: "You must login first!",
      removed: "Removed from wishlist ❌",
      failedRemove: "Failed to remove ❗",
      added: "Added to wishlist ✅",
      failedAdd: "Failed to add ❗",
      error: "Something went wrong ❗",
      viewDetails: "View Details",
    },
    ar: {
      loading: "جارٍ تحميل الكورسات...",
      noCourses: "لا توجد كورسات",
      mustLogin: "يجب تسجيل الدخول أولاً!",
      removed: "تمت الإزالة من المفضلة ❌",
      failedRemove: "فشل في الإزالة ❗",
      added: "تمت الإضافة إلى المفضلة ✅",
      failedAdd: "فشل في الإضافة ❗",
      error: "حدث خطأ ما ❗",
      viewDetails: "عرض التفاصيل",
    },
  };

useEffect(() => {
  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/courses/?lang=${lang}`);
      const data = await res.json();
      setCourses(data.courses || []);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchCourses();
}, [lang]); // 👈 كده كل ما اللغة تتغير، يعيد تحميل الكورسات


  if (loading)
    return <p className="text-center py-10">{translations[lang].loading}</p>;

  if (courses.length === 0)
    return (
      <h3 className="text-center py-10 text-lg font-semibold text-gray-600">
        {translations[lang].noCourses}
      </h3>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {courses.map((course) => {
        const isInWishlist = wishlist.some((c) => c.id === course.id);

        return (
          <div
            key={course.id}
            className="bg-white rounded-lg border p-2 shadow-sm relative"
          >
            <div className="relative">
              <img
                src={course.image}
                alt={course.name}
                className="rounded-lg mb-4 w-full h-40 object-cover"
              />

              <button
                onClick={() => toggleWishlist(course)}
                className="absolute top-2 right-2 p-1 rounded-full"
              >
                <Heart
                  className={`w-6 h-6 transition-colors ${
                    isInWishlist ? "text-red-500 fill-red-500" : "text-white"
                  }`}
                />
              </button>
            </div>

            <h3 className="font-bold text-lg">{course.name}</h3>
            <p className="text-sm text-gray-600">
              {course.duration} • {course.language}
            </p>
            <p className="text-xs text-gray-500 mt-1">{course.overview}</p>

            <div className="flex justify-between items-center mt-4 border-t border-gray-200 w-full mb-3 pt-3">
              <button
                className="w-[50%] ml-2 font-semibold text-[#3B99CC] bg-[#3B99CC1F] px-2 sm:px-6 py-2 rounded shadow-sm"
                onClick={() => navigate(`/details/${course.id}`)}
              >
                {translations[lang].viewDetails}
              </button>

              <span className="font-bold text-[#3B99CC]">${course.fees}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CoursesList;

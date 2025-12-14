/* eslint-disable @typescript-eslint/no-explicit-any */
import type { JSX } from "react/jsx-runtime";
import Account from "./Account";
import { useState, useEffect } from "react";
import Pagination from "../components/Pagination";
import { useLanguage } from "../context/useLanguage";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface Course {
  id: number;
  name: string;
  overview: string;
  image: string;
  fees: number;
  progress?: number; // لو عندك تقدم في الكورس
}

export default function MyCourses(): JSX.Element {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<Course[]>([]);

  const texts = {
    en: {
      title: "Courses",
      statusLabel: "Status:",
      options: ["All Courses", "Active", "Completed", "Pending"],
      watch: "Watch Lecture",
      finish: "% completed",
    },
    ar: {
      title: "الدورات",
      statusLabel: "الحالة:",
      options: ["كل الدورات", "نشطة", "مكتملة", "قيد الانتظار"],
      watch: "مشاهدة المحاضرة",
      finish: "% مكتمل",
    },
  };

  const t = texts[lang];
  const [status, setStatus] = useState(t.options[0]);

  // ✅ تحميل الكورسات من الـ API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("User not authenticated");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://194.238.22.100:3000/api/v1/enrollment/my-courses", {
          headers: { Authorization: `Bearer_${token}` },
        });

        // بيانات الكورسات الحقيقية موجودة في res.data.enrollments[*].course
        const enrolledCourses: Course[] = res.data.enrollments.map((e: any) => ({
          id: e.course.id,
          name: e.course.name,
          overview: e.course.overview,
          image: e.course.image,
          fees: e.course.fees,
          progress: e.progress ?? 0,
        }));

        setCourses(enrolledCourses);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // ✅ تحميل wishlist من localStorage
  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    if (saved) setWishlist(JSON.parse(saved));
  }, []);

  // ✅ حفظ wishlist في localStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (course: Course) => {
    const isInWishlist = wishlist.some((c) => c.id === course.id);
    let updated: Course[];
    if (isInWishlist) {
      updated = wishlist.filter((c) => c.id !== course.id);
      toast.info("Removed from wishlist ❌", { position: "top-center" });
    } else {
      updated = [...wishlist, course];
      toast.success("Added to wishlist ❤️", { position: "top-center" });
    }
    setWishlist(updated);
  };
  // ✅ فلترة الكورسات حسب الحالة
  const filteredCourses = courses.filter((course) => {
    if (status === t.options[0]) return true;
    if (status === t.options[1]) return course.progress! > 0 && course.progress! < 100;
    if (status === t.options[2]) return course.progress === 100;
    if (status === t.options[3]) return course.progress === 0;
    return true;
  });

  if (loading) return <p className="text-center py-10">{lang === "ar" ? "جارٍ تحميل الكورسات..." : "Loading courses..."}</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen w-full bg-white text-gray-800" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="mt-44"></div>
      <Account />

      <div className="mt-16 flex flex-col gap-2 w-full px-4 md:px-44">
        <div className={`mt-24 sm:mt-24 md:mt-1 lg:mt-2 mb-3 font-bold ${lang === "ar" ? "text-right" : "text-left"}`}>
          <h1 className="text-lg sm:text-xl md:text-2xl">{t.title}</h1>
        </div>

        <label className={`text-gray-600 text-sm font-medium ${lang === "ar" ? "text-right" : "text-left"}`}>
          {t.statusLabel}
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-md px-2 py-1 sm:py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-40 sm:w-60 md:w-56"
        >
          {t.options.map((opt, idx) => (
            <option key={idx}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="mt-8 w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => {
          const isInWishlist = wishlist.some((c) => c.id === course.id);

          return (
            <div key={course.id} className="bg-white rounded-lg overflow-hidden border p-2">
              <div className="relative h-40 bg-gray-200 overflow-hidden rounded-md">
                <img src={course.image} alt={course.name} className="w-full h-full object-cover" />
                <button
                  onClick={() => toggleWishlist(course)}
                  className="absolute top-2 right-2 p-1 rounded-full"
                >
                  <Heart
                    className={`w-6 h-6 transition-colors ${isInWishlist ? "text-red-500 fill-red-500" : "text-white"}`}
                  />
                </button>
              </div>

              <div className="p-1 flex flex-col gap-3">
                <h4 className="font-semibold text-sm line-clamp-2 text-black">{course.name}</h4>
                <div className="text-sm text-[#868686]">{course.overview}</div>
                <div className="w-full border-t border-gray-300"></div>

                {course.progress !== undefined ? (
                  <div className="flex items-center justify-between">
                    <div>

                      <button
  className="font-semibold bg-[#3B99CC1F] text-[#3B99CC] px-2 sm:px-6 py-1 rounded shadow-sm"
  onClick={() => navigate(`/corsePlayer/${course.id}`)  } // ✅ ابعت id هنا
>
  {t.watch}
</button>
                      {course.progress > 0 && course.progress < 100 && (
                        <div className="w-full h-[2px] mt-5 -mb-9 -ml-5 bg-[#3B99CC]"></div>
                      )}
                    </div>
                    <div className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.01em] text-[#23BD33] py-1">
                      {course.progress}
                      {t.finish}
                    </div>
                  </div>
                ) : (
<button
  className="font-semibold bg-[#3B99CC1F] text-[#3B99CC] px-2 sm:px-6 py-1 rounded shadow-sm"
  onClick={() => navigate(`/corsePlayer/${course.id}`)  } // ✅ ابعت id هنا
>
  {t.watch}
</button>

                )}
              </div>
            </div>
          );
        })}
      </div>

      <Pagination />
    </div>
  );
}

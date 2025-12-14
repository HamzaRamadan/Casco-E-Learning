import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../context/utils"; 

interface User {
  username: string;
  email?: string;
  avatar?: string;
}

export default function Account() {
  const location = useLocation();
  const { lang } = useLanguage();
  const [user, setUser] = useState<User | null>(null);

 useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) return;

  const fetchUser = () => {
    axios
      .get(`${API_BASE}/users/profile`, {
        headers: { Authorization: `Bearer_${token.trim()}` },
      })
      .then((res) => {
        setUser(res.data.data);
        localStorage.setItem("user", JSON.stringify(res.data.data)); 
      })
      .catch((err) => console.error("❌ Error fetching user:", err));
  };

  fetchUser();

  // ✅ listen للـ custom event
  const handleUserUpdate = () => {
    const updated = localStorage.getItem("user");
    if (updated) setUser(JSON.parse(updated));
  };

  window.addEventListener("userUpdated", handleUserUpdate);

  return () => {
    window.removeEventListener("userUpdated", handleUserUpdate);
  };
}, []);



  const texts = {
    en: {
      search: "What do you want to learn...",
      welcome: "Welcome back, ready to continue your learning journey!",
      tabs: [
        { name: "Dashboard", path: "/dashboard" },
        { name: "My Courses", path: "/myCourses" },
        { name: "Instructors", path: "/instructors" },
        { name: "Messages", path: "/messages" },
        { name: "Certificates", path: "/certificates" },
        { name: "Quizzes", path: "/quizzes" },
        { name: "Purchase History", path: "/history" },
        { name: "Settings", path: "/settings" },
      ],
    },
    ar: {
      search: "ماذا تريد أن تتعلم...",
      welcome: "مرحباً بعودتك، جاهز تكمل رحلتك التعليمية!",
      tabs: [
        { name: "لوحة التحكم", path: "/dashboard" },
        { name: "دوراتي", path: "/myCourses" },
        { name: "المدربين", path: "/instructors" },
        { name: "الرسائل", path: "/messages" },
        { name: "الشهادات", path: "/certificates" },
        { name: "الاختبارات", path: "/quizzes" },
        { name: "سجل المشتريات", path: "/history" },
        { name: "الإعدادات", path: "/settings" },
      ],
    },
  };

  const t = texts[lang];
  const  avatar1 = "/images/avatar.png"

  return (
    <div className="w-full -mt-[196px] mb-10" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="relative h-[200px] w-full bg-[#3B99CC1F]">
        <div className="absolute left-1/2 transform -translate-x-1/2 top-44 w-full max-w-6xl z-10 flex justify-center items-center">
          <div className="bg-white -mt-20 rounded-md p-4 w-[120%] mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <img
                src={user?.avatar || avatar1}
                alt="profile"
                className="w-16 h-16 rounded-full border-4 border-white shadow-sm"
              />
              <div
                className={`text-center md:text-left ${
                  lang === "ar" ? "md:text-right" : ""
                }`}
              >
                <h2 className="text-lg font-semibold mb-1">
                  {user ? user.username : "Guest"}
                </h2>
                <p className="text-xs text-gray-500">{t.welcome}</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-4 border-t pt-2">
              <ul
                className={`flex flex-wrap gap-4 md:gap-8 text-xs md:text-sm font-medium text-black ${
                  lang === "ar"
                    ? "justify-center md:justify-center"
                    : "justify-center md:justify-center"
                }`}
              >
                {t.tabs.map((tab) => {
                  const isActive = location.pathname === tab.path;
                  return (
                    <li
                      key={tab.name}
                      className={`pb-1 relative whitespace-nowrap ${
                        isActive ? "text-cyan-600 font-semibold" : ""
                      }`}
                    >
                      <Link to={tab.path} className="focus:outline-none">
                        {tab.name}
                      </Link>
                      {isActive && (
                        <div
                          className={`absolute -bottom-4 w-full h-0.5 bg-[#3B99CC] rounded ${
                            lang === "ar" ? "right-0" : "left-0"
                          }`}
                        ></div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

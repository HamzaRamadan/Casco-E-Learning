/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import {
  CirclePlay,
  MoveLeft,
  MoveRight,
  ShieldCheck,
  Trophy,
  UsersRound,
} from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import Account from "./Account";

const courses = [
  {
    id: 1,
    title: "Introduction to UX Design",
    subtitle: "Level 1 • 10 lectures",
    img: "https://picsum.photos/seed/1/600/400",
    progress: 61,
  },
  {
    id: 2,
    title: "Complete Web Development Bootcamp",
    subtitle: "Full stack • 24 lectures",
    img: "https://picsum.photos/seed/2/600/400",
    progress: 12,
  },
  {
    id: 3,
    title: "Copywriting & Freelance",
    subtitle: "Writing skills • 8 lectures",
    img: "https://picsum.photos/seed/3/600/400",
    progress: 0,
  },
  {
    id: 4,
    title: "Python from Zero to Hero",
    subtitle: "Beginner to Advanced",
    img: "https://picsum.photos/seed/5/600/400",
    progress: 0,
  },
  {
    id: 5,
    title: "React from Zero to Hero",
    subtitle: "Beginner to Advanced",
    img: "/images/react.jpeg",
  },
];

export default function CASCODashboard(): JSX.Element {
  const totalCourses = courses.length;
  const extendedCourses = [...courses, ...courses, ...courses];
  const [currentIndex, setCurrentIndex] = useState(totalCourses);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [visibleCount, setVisibleCount] = useState(3);
  const { lang } = useLanguage();

  // تحديث عدد الكروت الظاهرة حسب الشاشة
  useEffect(() => {
    function updateVisibleCount() {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    }
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + (lang === "ar" ? -1 : 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [lang]);

  // Loop reset
  useEffect(() => {
    if (currentIndex >= totalCourses * 2 || currentIndex <= 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(totalCourses);
      }, 500);
    } else setIsTransitioning(true);
  }, [currentIndex, totalCourses]);

  const texts = {
    en: {
      dashboard: "Dashboard",
      enrolled: "Enrolled Courses",
      active: "Active Courses",
      completed: "Completed Courses",
      instructors: "Course Instructors",
      welcome: "Let's Start Learning, Hamza",
      watch: "Watch Lecture",
      finish: "% completed",
    },
    ar: {
      dashboard: "لوحة التحكم",
      enrolled: "الدورات المسجلة",
      active: "الدورات النشطة",
      completed: "الدورات المكتملة",
      instructors: "المدربين",
      welcome: "هيا نبدأ التعلم يا حمزة",
      watch: "مشاهدة المحاضرة",
      finish: "% مكتمل",
    },
  };

  const t = texts[lang];

  return (
    <div
      className="min-h-screen w-full bg-white text-gray-800"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="mt-44" />
      <Account />

      {/* Main title */}
      <div className="mt-36 sm:mt-16 ml-4 md:ml-20 lg:ml-44 mr-4 md:mr-20 lg:mr-44 mb-5 font-bold ">
        <h1 className="text-lg sm:text-xl md:text-2xl">{t.dashboard}</h1>
      </div>

      {/* Stats row */}
      <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
        <StatCard
          icon={<CirclePlay />}
          bg="bg-[#FFEEE8]"
          textColor="text-[#FF7747]"
          number={957}
          label={t.enrolled}
        />
        <StatCard
          icon={<ShieldCheck />}
          bg="bg-[#EBEBFF]"
          textColor="text-[#564FFD]"
          number={6}
          label={t.active}
        />
        <StatCard
          icon={<Trophy />}
          bg="bg-[#E1F7E3]"
          textColor="text-[#23BD33]"
          number={951}
          label={t.completed}
        />
        <StatCard
          icon={<UsersRound />}
          bg="bg-[#3B99CC1F]"
          textColor="text-[#3B99CC]"
          number={241}
          label={t.instructors}
        />
      </div>

      {/* Courses carousel */}
      <div className="mt-8 w-[80%] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{t.welcome}</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCurrentIndex((prev) => prev + (lang === "ar" ? 1 : -1))
              }
              className="w-8 h-8 rounded border flex items-center justify-center bg-[#3B99CC1F] text-[#3B99CC]"
            >
              <MoveLeft />
            </button>
            <button
              onClick={() =>
                setCurrentIndex((prev) => prev + (lang === "ar" ? -1 : 1))
              }
              className="w-8 h-8 rounded border flex items-center justify-center bg-[#3B99CC1F] text-[#3B99CC]"
            >
              <MoveRight />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden w-full ">
          <div
            className={`flex ${
              isTransitioning
                ? "transition-transform duration-500 ease-in-out"
                : ""
            }`}
            style={{
              transform:
                lang === "ar"
                  ? `translateX(${currentIndex * (100 / visibleCount)}%)`
                  : `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {extendedCourses.map((course, idx) => (
              <div
                key={idx}
                className="px-2 box-border"
                style={{ minWidth: `${100 / visibleCount}%` }}
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden border  p-3">
                  <div className="h-40 bg-gray-200 overflow-hidden rounded-md">
                    <img
                      src={course.img}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-4 flex flex-col gap-3">
                    <h4 className="font-semibold text-sm line-clamp-2 text-black">
                      {course.title}
                    </h4>
                    <div className="text-sm text-[#868686]">
                      {course.subtitle}
                    </div>
                    <div className="w-full border-t border-gray-300"></div>
                    {course.progress ? (
                      <div className="flex items-center justify-between">
                        <button className="font-semibold bg-[#3B99CC1F] text-[#3B99CC] px-6 py-2 rounded shadow-sm">
                          {t.watch}
                        </button>
                        <div className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.01em]  text-[#23BD33]   py-2 ">
                          {course.progress}
                          {t.finish}
                        </div>
                      </div>
                    ) : (
                      <button className="font-semibold bg-[#3B99CC1F] text-[#3B99CC] px-3 py-2 rounded shadow-sm w-full">
                        {t.watch}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, bg, textColor, number, label }: any) {
  return (
    <div
      className={`rounded-md shadow-sm p-4 flex items-center gap-4 border  ${bg}`}
    >
      <div
        className={`w-12 h-12 flex items-center justify-center bg-white ${textColor}`}
      >
        {icon}
      </div>
      <div>
        <div className="text-xl font-semibold">{number}</div>
        <div className="text-sm text-gray-600">{label}</div>
      </div>
    </div>
  );
}

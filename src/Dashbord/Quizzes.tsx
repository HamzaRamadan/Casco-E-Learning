import React, { useState } from "react";
import Account from "./Account";
import Pagination from "../components/Pagination";
import { useLanguage } from "../context/useLanguage";
import {  CalendarDays, CheckCircle2, Clock, HelpCircle } from "lucide-react";
import { MdHelpCenter } from "react-icons/md";
import { FaQuestion } from "react-icons/fa";
import { RiProgress2Line } from "react-icons/ri";

type QuizStatus = "in-progress" | "not-started" | "completed";

interface Quiz {
  id: number;
  title: string;
  course: string;
  questionsCount: number;
  durationMinutes: number;
  date: string;
  status: QuizStatus;
}

const quizzes: Quiz[] = [
  {
    id: 1,
    title: "Final Exam – Basics of Web Design",
    course: "Introduction to Web Design",
    questionsCount: 30,
    durationMinutes: 30,
    date: "15 Aug 2025",
    status: "in-progress",
  },
  {
    id: 2,
    title: "UI Fundamentals – Quiz",
    course: "UI Design Basics",
    questionsCount: 20,
    durationMinutes: 20,
    date: "10 Sep 2025",
    status: "not-started",
  },
  {
    id: 3,
    title: "React Final Assessment",
    course: "React Development",
    questionsCount: 40,
    durationMinutes: 45,
    date: "01 Sep 2025",
    status: "completed",
  },
  {
    id: 4,
    title: "Vue Final Assessment",
    course: "Vue Development",
    questionsCount: 30,
    durationMinutes: 50,
    date: "10 Sep 2025",
    status: "completed",
  },
];

const QuizzesPage: React.FC = () => {
  const { lang } = useLanguage();
  const isRTL = lang === "ar";

  const [filter, setFilter] = useState<"all" | QuizStatus>("all");

  const filteredQuizzes =
    filter === "all"
      ? quizzes
      : quizzes.filter((quiz) => quiz.status === filter);

  const countInProgress = quizzes.filter(
    (q) => q.status === "in-progress"
  ).length;
  const countCompleted = quizzes.filter((q) => q.status === "completed").length;
  const countNotStarted = quizzes.filter(
    (q) => q.status === "not-started"
  ).length;

  // ✅ النصوص حسب اللغة
  const translations = {
    en: {
      title: "Quizzes",
      subtitle: "Manage Quizzes and View Results",
      all: "Total Quizzes",
      notStarted: "Not Started",
      inProgress: "In Progress",
      completed: "Completed",
      questions: "Questions",
      minutes: "minutes",
      date: "Date",
      continue: "Continue",
      start: "Start Quiz",
      results: "View Results",
      noQuizzes: "No quizzes found.",
      course: "Course",
    },
    ar: {
      title: "الاختبارات",
      subtitle: "إدارة الاختبارات وعرض النتائج",
      all: "كل الاختبارات",
      notStarted: "لم يبدأ",
      inProgress: "قيد التنفيذ",
      completed: "مكتمل",
      questions: "سؤال",
      minutes: "دقيقة",
      date: "التاريخ",
      continue: "متابعة",
      start: "بدء الاختبار",
      results: "عرض النتائج",
      noQuizzes: "لا توجد اختبارات.",
      course: "المقرر",
    },
  };

  const t = translations[lang];

  return (
    <div
      className={`min-h-screen w-full bg-white text-gray-800 ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mt-44"></div>
      <Account />
      <div className="max-w-6xl mx-auto p-6 font-sans">
        {/* Header */}
        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`mt-24 sm:mt-20 md:mt-1 lg:mt-2 mb-5  ${
            lang === "ar" ? "text-right" : "text-left"
          }`}
        >
          <h1 className="text-lg sm:text-xl md:text-2xl font-inter font-semibold text-[24px] leading-[32px] ">
            {t.title}
          </h1>
          <p className="text-gray-500 text-sm">{t.subtitle}</p>
        </div>

        {/* Clickable Stats Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6 cursor-pointer">
          <div
            onClick={() => setFilter("all")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#FFEEE8] cursor-pointer hover:shadow-md"
          >
            {/* الأيقونة */}
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#FF7747]">
              <HelpCircle />
            </div>

            {/* النصوص */}
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">
                {quizzes.length}
              </div>
              <div className="text-sm text-gray-600">{t.all}</div>
            </div>
          </div>

          <div
            onClick={() => setFilter("not-started")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#EBEBFF] cursor-pointer hover:shadow-md"
          >
            {/* الأيقونة */}
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#FACC15]">
              <Clock />
            </div>

            {/* النصوص */}
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">
                {countNotStarted}
              </div>
              <div className="text-sm text-gray-600">{t.notStarted}</div>
            </div>
          </div>

          <div
            onClick={() => setFilter("in-progress")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#EEF2FF] cursor-pointer hover:shadow-md"
          >
            {/* الأيقونة */}
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#4F46E5]">
             <RiProgress2Line className="w-7 h-7"/>

            </div>

            {/* النصوص */}
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">
                {countInProgress}
              </div>
              <div className="text-sm text-gray-600">{t.inProgress}</div>
            </div>
          </div>

          <div
            onClick={() => setFilter("completed")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#E1F7E3] cursor-pointer hover:shadow-md"
          >
            {/* الأيقونة */}
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#16A34A]">
              <CheckCircle2 />
            </div>

            {/* النصوص */}
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">
                {countCompleted}
              </div>
              <div className="text-sm text-gray-600">{t.completed}</div>
            </div>
          </div>
        </div>

        {/* Quiz Cards */}
        <div className="space-y-4 mt-6">
          {filteredQuizzes.length === 0 ? (
            <div className="text-center text-gray-500">{t.noQuizzes}</div>
          ) : (
            filteredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white shadow-sm border border-gray-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Left side */}
                <div className="flex items-start gap-3">
  {/* الأيقونة */}
  <div className="mt-1">
    {/* <FileQuestionMark size={32} className="text-white bg-black" /> */}

    <div className="w-8 h-8 flex items-center justify-center border-l-4 border-b-4 border-[#000] rounded-md">
      <MdHelpCenter className="w-10 h-10 text-[#000]" />
    </div>


  </div>


  {/* المحتوى */}
  <div>
    <h3
  className="font-poppins font-medium text-[20px] leading-[100%] tracking-[0em] text-[#262626] mb-1"
>
  {quiz.title}
</h3>


    <p
  className="font-poppins font-normal text-[15px] leading-[100%] tracking-[0em] text-[#3B99CC] px-2 py-2 mt-2 rounded mb-1 inline-block"
>
  {t.course}: {quiz.course}
</p>


    <div className="text-sm text-gray-500 flex flex-wrap gap-2">
      <span className="inline-flex items-center gap-2">

  <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[#ACACAC]">
      <FaQuestion className="text-white w-3 h-3" />
    </span>

  {t.questions}{quiz.questionsCount}
</span>

        {/* 📄 {quiz.questionsCount} {t.questions} */}
      <span className="inline-flex items-center gap-1">
  <Clock className="text-[#FF6636] w-4 h-4" />
  {quiz.durationMinutes} {t.minutes}
</span>



      <span className="inline-flex items-center gap-1">
        <CalendarDays className="text-[#4E5566] w-4 h-4" />
         {t.date}: {quiz.date}
      </span>
<span className="inline-flex items-center gap-2 font-normal">
  
  <Clock
  
    className={`w-4 h-4 ${
      quiz.status === "completed"
        ? "text-green-500"
        : quiz.status === "in-progress"
        ? "text-blue-500"
        : "text-[#4E5566]"
    }`}
  />
  <span
    className={`capitalize ${
      quiz.status === "completed"
        ? "text-green-500"
        : quiz.status === "in-progress"
        ? "text-blue-500"
        : "text-[#4E5566]"
    }`}
  >
    {quiz.status === "completed"
      ? "Completed"
      : quiz.status === "in-progress"
      ? "In Progress"
      : "Not Started"}
  </span>
</span>



    </div>
  </div>
</div>


                {/* Right side - Action Button */}
                <div className="mt-3 sm:mt-0 flex gap-2 ">
  {quiz.status === "in-progress" && (
    <button className="bg-blue-500 text-white px-4 py-2 rounded-full  hover:bg-blue-600 transition text-sm w-32">
      {t.continue}
    </button>
  )}
  {quiz.status === "not-started" && (
    <button className="bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition text-sm w-32">
      {t.start}
    </button>
  )}
  {quiz.status === "completed" && (
    <button className="bg-gray-500 text-white px-4 py-2 rounded-full hover:bg-gray-600 transition text-sm w-32">
      {t.results}
    </button>
  )}
</div>

              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        <Pagination />
      </div>
    </div>
  );
};

export default QuizzesPage;

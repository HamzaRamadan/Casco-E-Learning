/* eslint-disable @typescript-eslint/no-explicit-any */
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Account from "./Account";
import Pagination from "../components/Pagination";
import { useLanguage } from "../context/useLanguage";

// ✅ البيانات
const people = [
  {
    id: 1,
    name: "Hamza Ramadan",
    title: "UI/UX Designer",
    students: "236,568 students",
    image: "/images/hamza.jpeg",
  },
  {
    id: 2,
    name: "Jane Smith",
    title: "Backend Engineer",
    students: "89,000 students",
    image: "/images/hamza.jpeg",
  },
  {
    id: 3,
    name: "Ali Mohammed",
    title: "Frontend Engineer",
    students: "45,000 students",
    image: "/images/hamza.jpeg",
  },
  {
    id: 4,
    name: "Jane Smith",
    title: "Backend Engineer",
    students: "89,000 students",
    image: "/images/hamza.jpeg",
  },
  {
    id: 5,
    name: "Ali Mohammed",
    title: "Frontend Engineer",
    students: "45,000 students",
    image: "/images/hamza.jpeg",
  },
];

// ✅ النصوص
const texts = {
  en: {
    title: "Instructors",
    statusLabel: "Category:",
    all: "All Instructors",
    view: "View Profile",
    message: "Send Message",
  },
  ar: {
    title: "المدربين",
    statusLabel: "الفئة:",
    all: "كل المدربين",
    view: "عرض الملف",
    message: "إرسال رسالة",
  },
};

export default function Instructors() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const t = texts[lang];

  // ✅ العناوين المميزة
  const uniqueTitles = Array.from(new Set(people.map((p) => p.title)));

  // ✅ الفلترة
  const [status, setStatus] = useState("all");
  const filteredPeople =
    status === "all" ? people : people.filter((p) => p.title === status);

  const handleSendMessage = (person: any) => {
    navigate("/messages", { state: { user: person } });
  };
  const handleViewProfile = () => {
  navigate("/aboutInstructors");
};


  return (
    <div
      className="w-full bg-white text-gray-800"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="mt-44"></div>
      <Account />

      {/* Header + Filter */}
      <div className="mt-20 flex flex-col gap-2 w-full px-4 md:px-44">
        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`mt-24 sm:mt-20 md:mt-1 lg:mt-2 mb-5 font-bold ${
            lang === "ar" ? "text-right" : "text-left"
          }`}
        >
          <h1 className="text-lg sm:text-xl md:text-2xl">
            {t.title} ({filteredPeople.length})
          </h1>
        </div>

        <label
          className={`text-gray-600 text-sm font-medium ${
            lang === "ar" ? "text-right" : "text-left"
          }`}
        >
          {t.statusLabel}
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-md px-2 py-1 sm:py-1.5 text-sm 
          focus:outline-none focus:ring-2 focus:ring-blue-400
          w-40 sm:w-60 md:w-56"
        >
          <option value="all">{t.all}</option>
          {uniqueTitles.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
      </div>

      {/* Cards */}
      <div className="mt-8 mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 md:px-6">
        {filteredPeople.map((person) => (
          <ProfileCard
            key={person.id}
            image={person.image}
            name={person.name}
            title={person.title}
            students={person.students}
            viewLabel={t.view}
            messageLabel={t.message}
            onSendMessage={() => handleSendMessage(person)}
              onView={handleViewProfile}  

          />
        ))}
      </div>

      <Pagination />
    </div>
  );
}

// ✅ الكارد ككومبوننت منفصل
type ProfileCardProps = {
  image: string;
  name: string;
  title: string;
  students: string;
  viewLabel: string;
  messageLabel: string;
  onSendMessage: () => void;
  onView?: () => void;
};

const ProfileCard = ({
  image,
  name,
  title,
  students,
  viewLabel,
  messageLabel,
  onSendMessage,
  onView,
}: ProfileCardProps) => {
  return (
    <div className="bg-white border border-gray-200 p-3 rounded-2xl shadow-sm hover:shadow-md overflow-hidden flex flex-col">
      {/* الصورة */}
      <div className="w-full h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          style={{
            borderTopRightRadius: 35,
            borderBottomLeftRadius: 35,
          }}
        />
      </div>

      {/* المحتوى */}
      <div className="flex-1 p-6 text-center">
        <h3 className="font-semibold text-xl">{name}</h3>
        <p className="text-gray-500 text-sm mt-1">{title}</p>

        <div className="mt-4 border-t border-b pt-3 pb-3 text-sm">
          <span className="text-[#4E5566] font-semibold">
            {students.split(" ")[0]}
          </span>{" "}
          <span className="text-gray-500">
            {students.split(" ").slice(1).join(" ")}
          </span>
        </div>
      </div>

      {/* الأزرار */}
      <div className="flex gap-3">
       <button
  onClick={onView ?? (() => {})}
  className="w-1/2 px-2 font-inter font-semibold text-[14px] leading-[40px] tracking-[-0.004em] capitalize text-[#3B99CC] bg-[#3B99CC1F] hover:bg-blue-100 transition"
>
  {viewLabel}
</button>


        <button
          onClick={onSendMessage}
          className="w-1/2 px-2 font-inter font-semibold text-[14px] leading-[40px] tracking-[-0.004em] capitalize text-[#23BD33] bg-[#23BD332E] hover:bg-green-100 transition"
        >
          {messageLabel}
        </button>
      </div>
    </div>
  );
};

/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { FaCheckCircle, FaChevronLeft, FaChevronRight } from "react-icons/fa";



export const translations = {
  en: {
    title: "Flexible End-to-End Tools",
    nav: [
      "Audits & Certification",
      "Accreditation",
      "Standards",
      "Internal Audits",
      "Supplier & Second-Party Audits",
    ],
    content: {
      title: "Applications",
      description:
        "The Intact Platform is the leading cloud and on-premise Enterprise Resource Planning (ERP) solution for audits, assessments, certification, accreditation, and standards worldwide.",
    },
    HighlightsTitle:"Highlights",
     Highlights: [
      "Central Data And Management Hub",
      "Real-Time Comprehensive Analytics",
      "Easy Task Management & Tracking",
      "Accurate and Detailed Reporting",
      "Quick Issue Tracking & Resolution",
      "Seamless Integration with Other Systems",
    ],
},
  ar: {
    title: "أدوات مرنة شاملة",
    nav: [
      "التدقيق والشهادات",
      "الاعتماد",
      "المعايير",
      "التدقيق الداخلي",
      "تدقيق الموردين والجهات الخارجية",
    ],
    content: {
      title: "التطبيقات",
      description:
      "يُعد نظام Intact Platform الحل الرائد لإدارة موارد المؤسسات (ERP) للتدقيق والتقييم والشهادات والاعتماد والمعايير على مستوى العالم.",
    },
    HighlightsTitle:"أبرز الأحداث",
     Highlights: [
      "المركز الرئيسي لإدارة البيانات",
      "تحليلات شاملة في الوقت الفعلي",
      "إدارة ومتابعة المهام بسهولة",
      "تقارير دقيقة ومفصلة",
      "تتبع المشكلات وحلها بسرعة",
      "تكامل سلس مع الأنظمة الأخرى",
    ],
  },
};

const Flexible = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";
  const [activeIndex, setActiveIndex] = useState(0);

 const items = [
  {
    number: 1,
    title: isArabic ? "التطبيق 1" : "Application 1",
    description: isArabic
      ? "وصف مخصص للتطبيق الأول."
      : "Custom description for the first application.",
  },
  {
    number: 2,
    title: isArabic ? "التطبيق 2" : "Application 2",
    description: isArabic
      ? "تفاصيل حول التطبيق الثاني."
      : "Details about the second application.",
  },
  {
    number: 3,
    title: isArabic ? "التطبيق 3" : "Application 3",
    description: isArabic
      ? "معلومات حول التطبيق الثالث."
      : "Information about the third application.",
  },
  {
    number: 4,
    title: isArabic ? "التطبيق 4" : "Application 4",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
  {
    number: 5,
    title: isArabic ? "التطبيق 5" : "Application 5",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
  {
    number: 6,
    title: isArabic ? "التطبيق 6" : "Application 6",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
  {
    number: 7,
    title: isArabic ? "التطبيق 7" : "Application 7",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
  {
    number: 8 ,
    title: isArabic ? "التطبيق 8 " : "Application 8 ",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
  {
    number: 9,
    title: isArabic ? "التطبيق 9" : "Application 9",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
  {
    number: 10,
    title: isArabic ? "التطبيق 10" : "Application 10",
    description: isArabic
      ? "شرح التطبيق الرابع ومميزاته."
      : "Explanation and features of the fourth application.",
  },
];


  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="my-20 px-4">
      <h2
        className={`text-[#333333] font-poppins font-semibold text-[25px] leading-[61px] tracking-[0.01em] text-center ${
          lang === "ar" ? "font-arabic" : ""
        }`}
      >
        {t.title}
      </h2>

      {/* Nav Tabs */}
      <div className="w-[70%] mx-auto bg-[#F4F4F4]" style={{ height: "80px" }}>
        <div className="flex justify-center items-center gap-10 h-[85px] bg-[#F4F4F4]">
          {t.nav.slice(0, 5).map((item, idx) => (
            <span
              key={idx}
              className={`font-semibold text-[16px] px-5 py-2 rounded-md transition ${
                idx === 0
                  ? "text-[#3B99CC] bg-white px-1 py-4  shadow-sm"
                  : "text-[#141A1E5C] hover:text-[#3B99CC]"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Main Section */}
      <div className="flex min-h-screen bg-white font-sans mt-10">
        {/* Sidebar */}
        <div className="w-[420px] bg-[#F8F8F8] flex flex-col border-r border-gray-200">
          {items.map((item, index) => (
            <div key={index}>
              <div
                className={`flex items-center justify-between px-6 py-4 cursor-pointer transition-all ${
                  activeIndex === index
                    ? "bg-white shadow-sm"
                    : "hover:bg-white/70"
                }`}
                onClick={() => setActiveIndex(index)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 flex items-center justify-center rounded-full border-[1.5px] ${
                      activeIndex === index
                        ? "border-[#3B99CC] text-[#3B99CC]"
                        : "bg-[#fff] text-[#333333] border-transparent"
                    } font-semibold text-[14px]`}
                  >
                    {item.number.toString().padStart(2, "0")}
                  </div>

                  <span
                    className={`text-[15px] font-medium ${
                      activeIndex === index
                        ? "text-[#3B99CC]"
                        : "text-[#333333]"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                <span
                  className={`text-lg transition-transform ${
                    activeIndex === index ? "text-[#3B99CC]" : "text-[#333333]"
                  }`}
                >
                  {lang === "ar" ? <FaChevronLeft /> : <FaChevronRight />}
                </span>
              </div>

              {/* الخط الفاصل بين العناصر */}
              {index !== items.length - 1 && (
                <div className="h-[1px] bg-[#D9D9D9] mx-6"></div>
              )}
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 flex items-center justify-center p-16">
          <div className="max-w-md flex items-start gap-5">
            {/* Icon */}
            <div className="w-8 h-8 bg-[#3B99CC]/10 mx-5 mt-5 flex items-center justify-center rounded-full">
              <div className="py-5 flex items-center justify-center">
                <div
                  className="relative flex items-center justify-center rounded-full bg-white ml-3"
                  style={{ width: "60px", height: "60px" }}
                >
                  <div
                    className="absolute inset-0 rounded-full border-[10px]"
                    style={{ borderColor: "#3B99CC" }}
                  ></div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#3B99CC"
                    viewBox="0 0 512 512"
                    width="22"
                    height="22"
                  >
                    <path d="M256 0C114.624 0 0 57.312 0 128v256c0 70.688 114.624 128 256 128s256-57.312 256-128V128C512 57.312 397.376 0 256 0zM256 48c110.528 0 208 39.424 208 80s-97.472 80-208 80S48 168.576 48 128 145.472 48 256 48zM256 464c-110.528 0-208-39.424-208-80V320.96c38.368 33.856 115.776 55.04 208 55.04s169.632-21.184 208-55.04V384C464 424.576 366.528 464 256 464z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <h2
                className={`text-[20px] font-semibold text-[#1D2026] mb-2 ${
                  lang === "ar" ? "font-arabic" : ""
                }`}
              >
                {items[activeIndex].title}
              </h2>
              <p
                className={`text-[15px] text-[#333333]/80 leading-relaxed ${
                  lang === "ar" ? "font-arabic" : ""
                }`}
              >
                {items[activeIndex].description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights */}

     {/* Highlights */}
<div className="w-[80%] mx-auto bg-white px-8 py-10">
  <h2 className="text-2xl font-semibold text-[#333333] mb-6 ">
    {t.HighlightsTitle || "Highlights"}
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
    {t.Highlights.map((item, index) => (
      <div
        key={index}
        className={`flex items-center ${
          isArabic ? "space-x-reverse space-x-2" : "space-x-2"
        }`}
      >
        <FaCheckCircle className="text-[#3B99CC]" />
        <span className="text-[#333333]  sm:text-lg leading-[1.49] font-medium">
          {item}
        </span>
      </div>
    ))}
  </div>

  <div className="flex justify-center">
    <button className="bg-[#3B99CC] mt-5 text-white text-xs sm:text-sm font-semibold py-3 px-4 rounded transition">
      {isArabic ? "ابدأ الآن" : "GET STARTED TODAY"}
    </button>
  </div>
</div>

    </div>
  );
};

export default Flexible;

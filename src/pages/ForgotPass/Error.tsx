import { type JSX } from "react";

export default function Error({ lang }: { lang: "en" | "ar" }): JSX.Element {
  const texts = {
    en: {
      title: "❌ Error!",
      subtitle: "Something went wrong. Please try again later.",
      button: "Retry",
    },
    ar: {
      title: "❌! خطأ",
      subtitle: ".حدث خطأ ما. من فضلك حاول مرة أخرى لاحقًا",
      button: "إعادة المحاولة",
    },
  };

  const t = texts[lang];

  return (
    <div
      className={`flex items-center justify-center min-h-screen bg-gray-100 ${
        lang === "ar" ? "font-[Cairo] direction-rtl" : ""
      }`}
    >
      {/* ثابت العرض */}
      <div className="bg-white rounded-xl shadow-lg w-[460px] text-center overflow-hidden">
        {/* Top Gradient Section */}
        <div className="bg-gradient-to-r from-red-200 to-white h-24 relative flex justify-center">
          {/* Error Icon with White Border */}
          <div className="absolute -bottom-10 w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M12 2.25c-5.385 0-9.75 4.365-9.75 
                   9.75s4.365 9.75 9.75 9.75 9.75-4.365 
                   9.75-9.75S17.385 2.25 12 2.25zM9.72 
                   9.72a.75.75 0 011.06 0L12 10.94l1.22-1.22a.75.75 
                   0 111.06 1.06L13.06 12l1.22 1.22a.75.75 
                   0 11-1.06 1.06L12 13.06l-1.22 1.22a.75.75 
                   0 11-1.06-1.06L10.94 12 9.72 
                   10.78a.75.75 0 010-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pt-14 pb-8 min-h-[220px] flex flex-col justify-between">
          {/* Title */}
          <h2 className="text-2xl font-bold text-red-600 mb-2 flex items-center justify-center gap-2">
            {t.title}
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 mb-6">{t.subtitle}</p>

          {/* Button */}
          <button className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 transition">
            {t.button}
          </button>
        </div>
      </div>
    </div>
  );
}

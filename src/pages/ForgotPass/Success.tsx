import { type JSX } from "react";
import { useNavigate } from "react-router-dom";

export default function Success({ lang }: { lang: "en" | "ar" }): JSX.Element {
    const navigate = useNavigate();

  const texts = {
    en: {
      title: "🎉 Congratulations!",
      subtitle: "Your account has been created successfully.",
      button: "Skip",
    },
    ar: {
      title: "🎉! تهانينا",
      subtitle: ".تم إنشاء حسابك بنجاح",
      button: "تخطي",
    },
  };

  const t = texts[lang];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* ثابت العرض */}
      <div className="bg-white rounded-xl shadow-lg w-[460px] text-center overflow-hidden">
        {/* Top Gradient Section */}
        <div className="bg-gradient-to-r from-green-200 to-white h-24 relative flex justify-center">
          {/* Success Icon with White Border */}
          <div className="absolute -bottom-10 w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pt-14 pb-8 min-h-[220px] flex flex-col justify-between">
          {/* Title */}
          <h2 className="text-2xl font-bold text-green-600 mb-2 flex items-center justify-center gap-2">
            {t.title}
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 mb-6">{t.subtitle}</p>

          {/* Button */}
         <button
      onClick={() => navigate("/home")}
      className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 transition"
    >
      {t.button}
    </button>
        </div>
      </div>
    </div>
  );
}

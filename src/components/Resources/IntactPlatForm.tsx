/* eslint-disable react-refresh/only-export-components */
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    title: "Register for Our Upcoming Webinars",
    description:
      "Do you want to learn more about our Products, Features, and Solutions? View our upcoming live webinars with internal and external experts in the TIC Industry. Don’t miss the chance to be a part of it. Register now!",
    button: "DOWNLOAD",
  },
  ar: {
    title: "سجل في الندوات القادمة",
    description:
      "هل ترغب في معرفة المزيد عن منتجاتنا وميزاتنا وحلولنا؟ شاهد ندواتنا المباشرة القادمة مع خبراء داخليين وخارجيين في صناعة TIC. لا تفوت الفرصة وكن جزءًا منها. سجل الآن!",
    button: "تحميل",
  },
};

const IntactPlatForm: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";

  return (
    <section dir={isArabic ? "rtl" : "ltr"} className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 bg-white relative overflow-hidden">
      {/* Left Text Section */}
      <div className="max-w-md">
        <h2 className="text-2xl md:text-3xl font-bold text-[#333333] mb-4">
          {t.title}
        </h2>
        <p className="text-[#333333] mb-6 leading-relaxed">
         {t.description}
        </p>
        <button className="bg-[#3B99CC]  text-white text-sm font-semibold px-6 py-2 rounded transition">
          {t.button}
        </button>
      </div>

      {/* Right Image Section */}
   <div
      className={`relative w-[320px] md:w-[420px] ${
        isArabic ? "mt-20 md:mt-32 order-last" : "mt-12 md:mt-0"
      }`}
    >
      {/* خلفية النقط */}
      <div className="relative flex flex-col space-y-4">
        <img
          src="/images/dotResourses.png"
          alt="dots background"
          className={`absolute w-96 md:w-96 h-96 opacity-70 select-none pointer-events-none transition-all duration-300 ${
            isArabic
              ? "-top-[30px] left-[-80px]"
              : "-top-16 left-28 md:-top-16 md:left-28" 
          }`}
        />
      </div>

      {/* الصورة الأساسية */}
      <div className="relative w-[320px] md:w-[420px] transition-all duration-300">
        <div
          className={`absolute w-full h-44 bg-[#F4F4F4] ${
            isArabic
              ? "-bottom-20 left-10" 
              : "-bottom-10 right-10"
          }`}
        ></div>

        <div
          className={`relative flex flex-col space-y-4 ${
            isArabic ? "translate-y-10" : ""
          }`}
        >
          <img
            src="/images/intactPlatform.jpg"
            alt="webinar"
            className="shadow-xl"
          />
        </div>
      </div>
    </div>

    </section>
  );
};


export default IntactPlatForm
/* eslint-disable react-refresh/only-export-components */
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    blueSection: {
      title: "Casco Platform Benefits – Facts and Figures",
      subtitle: "Casco Platform ROI Whitepaper",
      description:
        "The Intact Platform is the leading cloud and on-premise Enterprise Resource Planning (ERP) solution for audits, assessments, certification, accreditation, and standards worldwide.",
      button: "DOWNLOAD WHITEPAPER",
    },
  },
  ar: {
    blueSection: {
      title: "فوائد منصة كاسكو – حقائق وأرقام",
      subtitle: "الورقة البيضاء لعائد الاستثمار لمنصة كاسكو",
      description:
        "تُعد منصة Intact الحل الرائد على السحابة أو داخل المؤسسات لإدارة التدقيق، والتقييم، ومنح الشهادات، والاعتماد، والمعايير على مستوى العالم.",
      button: "تحميل الورقة البيضاء",
    },
  },
};
const BlueSection = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";
  return (
    <div>
      {/* ---------- Blue Section ---------- */}
      <div
        className="w-full bg-[#3B99CC] text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-48 py-14"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div
          className={`flex-1 mb-8 md:mb-0 pr-10 md:pr-10 ${
            isArabic ? "md:pl-10 md:border-l-2" : "md:mr-10 md:border-r-2"
          } border-white`}
        >
          <h2 className="text-[40px] font-[500] leading-[61px] tracking-[0.01em] text-white ">
            {t.blueSection.title}
          </h2>
        </div>

        <div className={`flex-1 ${isArabic ? "md:pr-10" : "md:pl-10"}`}>
          <h3 className="text-[25px] font-[600] leading-[61px] tracking-[0.01em] text-white ">
            {t.blueSection.subtitle}
          </h3>

          <p className="text-[18px] font-normal leading-[40px] text-white w-[600px]">
            {t.blueSection.description}
          </p>

          <button className="font-[500] text-[17px] leading-[32px] tracking-[-0.6px] text-white border-2 mt-5 border-white px-4 py-2 rounded-sm hover:bg-white hover:text-[#3B99CC] transition">
            {t.blueSection.button}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlueSection;

/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    leftSmall: "MSVS",
    leftTitle: "MSVS - Efficient Audit Tracking with casco",
    leftDesc:
      "With ICASCO, you'll experience unmatched efficiency, optimized workflows, and the competitive edge your business deserves at a streamlined price.",
    leftBtn: "CASE STUDY",
    joinTitle: "Join the Revolution Today",
    joinP1:
      "Unlock the full potential of your certification body with ICASCO. Experience unmatched efficiency, optimized workflows, and enhanced mobility with our revolutionary plug-and-play solution. Empower your business with the competitive edge it deserves and stay ahead of the curve.",
    joinP2:
      "Are you ready to embark on a new era of audit and certification excellence? Contact us today to schedule a demo and see ICASCO in action or",
    joinLink: "discover our resources below",
    joinP3:
      "Revolutionize your audits, transform your certification processes, and propel your business towards success with Intact.",
  },
  ar: {
    leftSmall: "MSVS",
    leftTitle: "MSVS - تتبع المراجعة بكفاءة مع casco",
    leftDesc:
      "مع ICASCO، ستحصل على كفاءة لا مثيل لها، وتدفقات عمل محسّنة، وميزة تنافسية يستحقها عملك بسعر مناسب.",
    leftBtn: "دراسة الحالة",
    joinTitle: "انضم إلى الثورة اليوم",
    joinP1:
      "افتح الإمكانات الكاملة لجهة إصدار الشهادات الخاصة بك مع ICASCO. استمتع بكفاءة لا مثيل لها وتدفقات عمل محسّنة وقدرات تنقل متقدمة من خلال حلنا الثوري الجاهز للتشغيل. عزز عملك بالميزة التنافسية التي يستحقها وابق في الصدارة.",
    joinP2:
      "هل أنت مستعد لبدء عصر جديد من التميز في المراجعة وإصدار الشهادات؟ تواصل معنا اليوم لحجز عرض توضيحي ومعرفة ICASCO أثناء العمل أو",
    joinLink: "اكتشف مواردنا أدناه",
    joinP3:
      "حوّل عمليات المراجعة لديك، وطوّر إجراءات إصدار الشهادات، وادفع عملك نحو النجاح مع Intact.",
  },
};

const EfficientPart: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";

  return (
    <>
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full flex justify-center bg-[#F7F8FA] py-16"
      >
        <div className="max-w-7xl w-full bg-white rounded-md shadow-md grid grid-cols-1 md:grid-cols-2 overflow-hidden -mt-24">
          {/* -------- Left Part-------- */}
          <div className="bg-[#3B99CC] text-white p-10 py-16 flex flex-col justify-center">
            {/* عنوان صغير */}
            <p className="uppercase text-sm tracking-widest mb-2 flex items-center">
              <span className="block w-10 h-[1px] bg-[#fff] mr-3"></span>
              {t.leftSmall}
            </p>

            {/* العنوان  */}
            <h2 className="text-2xl md:text-3xl font-medium leading-snug mb-5">
              {t.leftTitle}
            </h2>

            {/* الوصف */}
            <p className="text-[#fff] text-sm md:text-base leading-relaxed mb-8 max-w-md">
              {t.leftDesc}
            </p>

            {/* الزرار */}
            <button className="border border-white mx-auto text-white px-6 py-2 mt-10 mb-10 text-sm rounded-sm hover:bg-[#E5E7EB] hover:text-[#3B99CC] transition-all duration-300 w-fit">
              {t.leftBtn}
            </button>
          </div>

          {/* -------- Right Part-------- */}
          <div className="bg-white flex flex-col items-center justify-center p-10">
            {/* الأشكال */}
            <div
              className={`flex items-center mb-4 ${
                isArabic ? "space-x-2 space-x-reverse" : "space-x-2"
              }`}
            >
              {" "}
              <div
                className=" bg-[#1E293B] opacity-100 rotate-0"
                style={{ width: "60px", height: "70px" }}
              ></div>
              <div
                className=" bg-[#334155] opacity-100 rounded-full"
                style={{ width: "60px", height: "65px" }}
              ></div>
              <div
                className=" bg-[#475569] opacity-100 rounded-full"
                style={{ width: "60px", height: "65px" }}
              ></div>
            </div>

            <div
              className="text-[#333333] font-normal align-middle"
              style={{
                fontFamily: "'Static', sans-serif",
                fontSize: "48px",
                lineHeight: "56px",
              }}
            >
              Buildaa
            </div>
          </div>
        </div>
      </section>

      {/* Join the Revolution Today */}
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className="flex flex-col items-start text-start w-[80%] mx-auto my-16 px-4"
      >
        <h2
          className="text-[#333333] font-semibold"
          style={{ fontSize: "30px" }}
        >
          {t.joinTitle}
        </h2>

        <p
          className="text-[#333333] mt-6 w-[650px]"
          style={{ fontSize: "16px" }}
        >
          {t.joinP1}
        </p>

        <p
          className="text-[#333333] mt-4 w-[650px]"
          style={{ fontSize: "16px" }}
        >
          {t.joinP2}{" "}
          <a href="#" className="text-[#3B99CC] underline">
            {t.joinLink}
          </a>
          .
        </p>

        <p
          className="text-[#333333] mt-4 w-[650px]"
          style={{ fontSize: "16px" }}
        >
          {t.joinP3}
        </p>
      </div>

      <div className="bg-[#D9D9D9] w-[90%] h-[2px] opacity-100 mx-auto"></div>
    </>
  );
};

export default EfficientPart;

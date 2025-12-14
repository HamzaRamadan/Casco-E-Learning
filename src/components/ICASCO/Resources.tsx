/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    title: "Resources",

    // Card 1
    card1Title: "Intact Spark Webinars",
    card1P1:
      'Explore the power of the webinar “The Smart Solution for Management CBs” and take your audits to the next level.',
    card1P2:
      "Watch our free on-demand webinar with our Head of Marketing, Paul Rathmayr, and Intact product expert, Kathi Grieshaber, and learn more about our latest product, Intact Spark.",
    card1P3:
      "Or register for our “Discover Intact Spark” live webinar and get a sneak peek of the key features and how to use Intact Spark in a live Demo with our Intact Spark expert Ryan Robinson!",
    card1Btn: "GO TO WEBINARS",

    // Card 2
    card2Title: "Intact Spark Factsheet",
    card2P1: "Intact Spark: Enable Integrity Anywhere",
    card2P2:
      "View the Intact Spark factsheet and read more about the key features and highlights Intact Spark has in store.",
    card2Btn: "READ NOW",

    // Card 3
    card3Title: "Intact Spark Whitepaper",
    card3P1:
      "Learn how Intact Spark can foster your growth and success in our dedicated whitepaper!",
    card3P2:
      "Get an outline of challenges and opportunities for management CBs, and a complete overview of Intact Spark’s optimized audit workflow and product features.",
    card3Btn: "DOWNLOAD NOW",
  },

  ar: {
    title: "الموارد",

    // Card 1
    card1Title: "ندوات Intact Spark عبر الإنترنت",
    card1P1:
      'اكتشف قوة الندوة "الحل الذكي لجهات إدارة الشهادات" وارتقِ بعمليات التدقيق إلى المستوى التالي.',
    card1P2:
      "شاهد ندوتنا المجانية عند الطلب مع رئيس قسم التسويق بول راثماير وخبيرة منتجات Intact كاثي غريزهابر، وتعرف على أحدث منتجاتنا، Intact Spark.",
    card1P3:
      'أو سجّل في ندوتنا المباشرة "اكتشف Intact Spark" واحصل على نظرة سريعة على الميزات الرئيسية وكيفية استخدام Intact Spark في عرض مباشر مع خبيرنا رايان روبنسون!',
    card1Btn: "اذهب إلى الندوات",

    // Card 2
    card2Title: "نشرة حقائق Intact Spark",
    card2P1: "Intact Spark: تمكين النزاهة في أي مكان",
    card2P2:
      "اطّلع على نشرة حقائق Intact Spark واقرأ المزيد عن الميزات البارزة وما تقدمه Intact Spark.",
    card2Btn: "اقرأ الآن",

    // Card 3
    card3Title: "الورقة البيضاء لـ Intact Spark",
    card3P1:
      "تعرّف على كيفية مساهمة Intact Spark في نموك ونجاحك من خلال الورقة البيضاء المخصصة!",
    card3P2:
      "احصل على نظرة عامة على التحديات والفرص لجهات إدارة الشهادات، ومراجعة كاملة لسير عمل المراجعة المحسّن وميزات المنتج في Intact Spark.",
    card3Btn: "حمّل الآن",
  },
};

const ResourcesSection: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";

  return (
    <>
      {/* Card 1 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">
          {/* Section Title */}
          <h2 className="text-2xl font-semibold text-[#333333] mb-10">
            {t.title}
          </h2>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>

            {/* Right Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4">
                {t.card1Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card1P1}</p>
              <p className="text-[#333333] leading-relaxed mb-4">{t.card1P2}</p>
              <p className="text-[#333333] leading-relaxed mb-6">{t.card1P3}</p>

              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
                {t.card1Btn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Card 2 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4">
                {t.card2Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card2P1}</p>

              <p className="text-[#333333] leading-relaxed mb-6">{t.card2P2}</p>

              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
                {t.card2Btn}
              </button>
            </div>

            {/* Right Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Card 3 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>

            {/* Right Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4">
                {t.card3Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card3P1}</p>
              <p className="text-[#333333] leading-relaxed mb-4">{t.card3P2}</p>

              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300 mt-5">
                {t.card3Btn}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ResourcesSection;

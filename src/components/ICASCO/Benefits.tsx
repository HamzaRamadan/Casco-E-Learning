import  { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
    cards: Array(12).fill({
      title: "Entity Management",
      subtitle: "All in one place.",
      description:
        "You got curious and want to know more about ICASCO? – Register for our free live webinar series with one of our ICASCO experts now!",
      img: "/images/5927257720241637507.jpg",
    }),
    keyBenefitsTitle: "Key Benefits",
    whoTitle: "Who Is It For?",
    whoText1:
      "Welcome to the future of audit and certification solutions with ICASCO. Our groundbreaking plug-and-play software is designed to transform the way management certification bodies (CBs) approach audits and streamline their certification processes.",
    whoText2:
      "With ICASCO, you’ll experience unmatched efficiency, optimized workflows, and the competitive edge your business deserves at a streamlined price.",
    whoText3:
      "You got curious and want to know more about ICASCO? – Register for our free live webinar series with one of our ICASCO experts now!",
    caseTitle: "ICASCO SAAS Case Study",
    caseText:
      "Read more about one of our customers’ experience with ICASCO.",
  },
  ar: {
    cards: Array(12).fill({
      title: "إدارة الكيانات",
      subtitle: "كل شيء في مكان واحد.",
      description:
        "هل أصبحت فضوليًا وتريد معرفة المزيد عن ICASCO؟ – سجّل الآن في سلسلة الندوات المباشرة المجانية مع أحد خبرائنا في ICASCO!",
      img: "/images/5927257720241637507.jpg",
    }),
    keyBenefitsTitle: "الفوائد الرئيسية",
    whoTitle: "لمن هذا النظام؟",
    whoText1:
      "مرحبًا بك في مستقبل حلول التدقيق ومنح الشهادات مع ICASCO. تم تصميم برنامجنا الثوري الجاهز للتشغيل لتغيير طريقة تعامل هيئات منح الشهادات مع عمليات التدقيق وتبسيط إجراءات منح الشهادات.",
    whoText2:
      "مع ICASCO، ستحصل على كفاءة لا مثيل لها، وتدفقات عمل محسّنة، وميزة تنافسية يستحقها عملك بسعر مناسب.",
    whoText3:
      "هل أصبحت مهتمًا وتريد معرفة المزيد عن ICASCO؟ – سجّل الآن في سلسلة الندوات المباشرة المجانية مع أحد خبرائنا!",
    caseTitle: "دراسة حالة ICASCO SAAS",
    caseText: "اقرأ المزيد عن تجربة أحد عملائنا مع ICASCO.",
  },
};


const Benefits = () => {
    const VISIBLE_CARDS = 4;
    
      const { lang } = useLanguage();
      const t = translations[lang];
      const [currentIndex, setCurrentIndex] = useState(VISIBLE_CARDS);
      const [isTransitioning, setIsTransitioning] = useState(true);
    
      const cards = t.cards;
    
      useEffect(() => {
        if (currentIndex >= cards.length + VISIBLE_CARDS) {
          setTimeout(() => {
            setIsTransitioning(false);
            setCurrentIndex(VISIBLE_CARDS);
          }, 500);
        }
        if (currentIndex <= 0) {
          setTimeout(() => {
            setIsTransitioning(false);
            setCurrentIndex(cards.length);
          }, 500);
        }
      }, [currentIndex]);
    
      useEffect(() => {
        if (!isTransitioning) {
          setTimeout(() => setIsTransitioning(true), 50);
        }
      }, [isTransitioning]);
    
      const isArabic = lang === "ar";
  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
        {/* Key Benefits */}
      <section className="bg-[#3B99CC] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-white text-2xl font-semibold mb-12">
            {t.keyBenefitsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.slice(0, 4).map((card, i) => (
              <div
                key={i}
                className="bg-[#F4F4F4] shadow-md p-8 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="py-5 flex items-center justify-center">
                  <div
                    className="relative flex items-center justify-center rounded-full bg-white"
                    style={{ width: "90px", height: "90px" }}
                  >
                    <div
                      className="absolute inset-0 rounded-full border-[10px]"
                      style={{ borderColor: "#3B99CC" }}
                    ></div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#3B99CC"
                      viewBox="0 0 512 512"
                      width="45"
                      height="45"
                    >
                      <path d="M256 0C114.624 0 0 57.312 0 128v256c0 70.688 114.624 128 256 128s256-57.312 256-128V128C512 57.312 397.376 0 256 0zM256 48c110.528 0 208 39.424 208 80s-97.472 80-208 80S48 168.576 48 128 145.472 48 256 48zM256 464c-110.528 0-208-39.424-208-80V320.96c38.368 33.856 115.776 55.04 208 55.04s169.632-21.184 208-55.04V384C464 424.576 366.528 464 256 464z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#333333] mb-1 leading-snug whitespace-pre-line">
                  {card.title.replace(" ", "\n")}
                </h3>
                <p className="text-[#000000A6] text-sm mb-4">
                  {card.subtitle}
                </p>
                <p className="text-[#555555] mb-5 text-sm leading-6">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Benefits
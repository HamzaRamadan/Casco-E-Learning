import  { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
 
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
const WhoIs = () => {
      const { lang } = useLanguage();
      const t = translations[lang];
      const [isTransitioning, setIsTransitioning] = useState(true);
    
    
     
      useEffect(() => {
        if (!isTransitioning) {
          setTimeout(() => setIsTransitioning(true), 50);
        }
      }, [isTransitioning]);
    
      const isArabic = lang === "ar";
  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
         {/* Who Is It For */}
      <div className="flex flex-col items-start w-[80%] mx-auto my-16 px-4 text-[#333]">
        <h2 className="text-[30px] font-semibold">{t.whoTitle}</h2>
        <p className="mt-6 text-[16px]">{t.whoText1}</p>
        <p className="mt-4 text-[16px]">{t.whoText2}</p>
        <p className="mt-4 text-[16px]">{t.whoText3}</p>
      </div>
       {/* Case Study */}
      <div className="flex flex-col items-start w-[80%] mx-auto my-16 px-4 text-[#333]">
        <h2 className="text-[30px] font-semibold">{t.caseTitle}</h2>
        <p className="mt-6 text-[16px]">{t.caseText}</p>
      </div>
    </div>
  )
}

export default WhoIs
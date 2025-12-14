/* eslint-disable react-refresh/only-export-components */
import React, { useEffect, useRef, useState } from "react";
import MainNavbar from "../../components/MainNavbar/MainNavbar";
import { useLanguage } from "../../context/LanguageContext";
import { FaPlay } from "react-icons/fa";
import EntityCard from "./EntityCard";
import EfficientPart from "./EfficientPart";
import ResourcesSection from "./Resources";
import ContactForm from "../TrainingPage/ContactForm";
import Benefits from "./Benefits";
import WhoIs from "./WhoIs";

const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
  
  if (!ref.current) return;

  const yOffset = -80; // ارتفاع الـ Navbar
  const y = ref.current.getBoundingClientRect().top + window.scrollY + yOffset;

  window.scrollTo({ top: y, behavior: "smooth" });
};

export const translations = {
  en: {
    title: "iCASCO SAAS",
    section1Title: "iCASCO SaaS",
    section1Text:
      "Introducing iCASCO Spark: The Smart Solution for Management Certification Bodies, Enabling Integrity Anywhere.",
    nav: [
      "OVERVIEW",
      "HIGHLIGHTS",
      "BENEFITS",
      "WHO IT’S FOR",
      "RESOURCES",
      "BOOK A DEMO",
    ],
    whatTitle: "What is iCASCO SaaS?",
    whatText1:
      "Welcome to the future of audit and certification solutions with iCASCO . Our groundbreaking plug-and-play software is designed to transform the way management certification bodies (CBs) approach audits and streamline their certification processes.",
    whatText2:
      "With iCASCO , you’ll experience unmatched efficiency, optimized workflows, and the competitive edge your business deserves at a streamlined price.",
    whatText3:
      "You got curious and want to know more about iCASCO ? – Register for our free live webinar series with one of our iCASCO  experts now!",
    register: "REGISTER NOW",
    videoTitle: "iCASCO Introduction Video",
    effTitle: "Efficiency Redefined",
  },
  ar: {
    title: "iCASCO SAAS",
    section1Title: "iCASCO SaaS",
    section1Text:
      "نقدم لكم iCASCO : الحل الذكي لهيئات منح الشهادات الإدارية، لتمكين النزاهة في أي مكان.",
    nav: [
      "نظرة عامة",
      "أبرز المزايا",
      "الفوائد",
      "لمن هذا المنتج",
      "الموارد",
      "احجز عرضًا توضيحيًا",
    ],
    whatTitle: "ما هو iCASCO SaaS؟",
    whatText1:
      "مرحبًا بكم في مستقبل حلول التدقيق ومنح الشهادات مع iCASCO . برنامجنا المبتكر الجاهز للتشغيل مصمم لتغيير طريقة تعامل هيئات منح الشهادات مع عمليات التدقيق وتبسيط إجراءات الشهادات.",
    whatText2:
      "مع iCASCO ، ستختبر كفاءة لا مثيل لها، وتدفقات عمل محسّنة، وميزة تنافسية تليق بنشاطك التجاري بسعر مناسب.",
    whatText3:
      "هل أصبحت مهتمًا وترغب بمعرفة المزيد عن iCASCO ؟ – سجّل الآن في سلسلة الندوات المجانية المباشرة مع أحد خبرائنا!",
    register: "سجّل الآن",
    videoTitle: "فيديو تعريفي عن iCASCO",
    effTitle: "إعادة تعريف الكفاءة",
  },
};

const ICASCO: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [scrolling, setScrolling] = useState(false);
  const isArabic = lang === "ar";
  const overviewRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const whoRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  const sections = [
    { title: t.nav[0], ref: overviewRef },
    { title: t.nav[1], ref: highlightsRef },
    { title: t.nav[2], ref: benefitsRef },
    { title: t.nav[3], ref: whoRef },
    { title: t.nav[4], ref: resourcesRef },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const tabsRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [tabsTop, setTabsTop] = useState<number | null>(null);

  useEffect(() => {
    if (tabsRef.current && tabsTop === null) {
      setTabsTop(tabsRef.current.offsetTop);
    }

    const handleScroll = () => {
      if (tabsTop === null) return;
      if (window.scrollY >= tabsTop - 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tabsTop]);

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-white font-sans">
      <MainNavbar scrolling={scrolling} bgColor="transparent" />

      {/* Hero Section */}
      <div className="w-screen flex items-center justify-center text-white bg-cover bg-center">
        <div className="w-full min-h-screen relative -mt-5 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center filter brightness-75"
            style={{ backgroundImage: `url("/images/iCASCOSAAS.jpg")` }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(23, 35, 43, 0.6) 23.56%, rgba(59, 153, 204, 0.6) 100%)",
            }}
          />
          <div className="relative z-10 w-full h-screen flex justify-center items-center text-center px-4">
            <h2
              className="font-semibold"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "80px",
                paddingBottom: "10px",
              }}
            >
              {t.title}
            </h2>
          </div>
        </div>
      </div>

      {/* Section Title */}
      <div className="w-[80%] mx-auto flex items-center gap-3 my-10">
        <div className="bg-[#3B99CC]" style={{ width: "124px", height: "5px" }}></div>
        <h2 className="text-[#333333] font-semibold text-[30px]">{t.section1Title}</h2>
      </div>

      {/* Description */}
      <div className="flex items-center justify-center mb-5 text-center">
        <p className="text-[#333333] font-semibold text-[16px] w-[80%]">{t.section1Text}</p>
      </div>

      {/* Nav Tabs */}
      <div
        ref={tabsRef}
        className={`w-full bg-[#F4F4F4] transition-all duration-300 ${
          isSticky ? "fixed top-[80px] left-0 z-30 shadow-md" : ""
        }`}
      >
        <div className="flex justify-center items-center gap-10 h-[80px] bg-[#F4F4F4]">
          {sections.map((item, idx) => (
            <span
              key={idx}
              onClick={() => {
                setActiveTab(idx);
                scrollToSection(item.ref);
              }}
              className={`cursor-pointer font-semibold text-[16px] transition-colors duration-200 ${
                activeTab === idx ? "text-[#3B99CC]" : "text-[#141A1E5C] hover:text-[#3B99CC]"
              }`}
            >
              {item.title}
            </span>
          ))}

          <div
            className="relative inline-block cursor-pointer"
            onClick={() => {
              setActiveTab(sections.length);
              scrollToSection(demoRef);
            }}
          >
            <span
              className={`relative z-10 px-4 font-semibold text-[16px] transition-colors duration-200 ${
                activeTab === sections.length
                  ? "text-[#3B99CC]"
                  : "text-[#333333] hover:text-[#3B99CC]"
              }`}
            >
              {t.nav[5]}
            </span>
            {activeTab === sections.length && (
              <div
                className="absolute left-1/2 bottom-1 z-0 -translate-x-1/2"
                style={{ width: "90%", height: "10px", background: "#3B99CC5C" }}
              ></div>
            )}
          </div>
        </div>
      </div>

      {/* What is iCASCO SaaS */}
      <div
        ref={overviewRef}
        className="flex flex-col items-start w-[80%] mx-auto my-16 px-4 text-[#333]"
      >
        <h2 className="font-semibold text-[30px]">{t.whatTitle}</h2>
        <p className="mt-6 text-[16px]">{t.whatText1}</p>
        <p className="mt-4 text-[16px]">{t.whatText2}</p>
        <p className="mt-4 text-[16px]">{t.whatText3}</p>
        <button className="bg-[#3B99CC] text-white mt-10 rounded-md px-6 py-2 font-medium text-[17px]">
          {t.register}
        </button>
      </div>

      {/* Video Section */}
      <div ref={highlightsRef} className="relative flex justify-center items-center my-16">
        <img
          src="/images/vidICasco.jpg"
          alt="iCASCO Video"
          className="w-[80%] h-[80vh] object-cover"
        />
        <div
          className="absolute rounded-full bg-white p-6 flex items-center justify-center"
          style={{
            width: "80px",
            height: "80px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <FaPlay className="text-[#3B99CC] w-7 h-7" />
        </div>
      </div>

      <h3 className="text-center text-[#333333] font-semibold text-[16px] leading-[44px]">
        {t.videoTitle}
      </h3>

      {/* Efficiency Redefined */}
      <div className="flex flex-col items-start w-[80%] mx-auto my-16 px-4 text-[#333]">
        <h2 className="font-semibold text-[30px]">{t.effTitle}</h2>
        <p className="mt-6 text-[16px]">{t.whatText1}</p>
        <p className="mt-4 text-[16px]">{t.whatText2}</p>
        <p className="mt-4 text-[16px]">{t.whatText3}</p>
      </div>

      <div >
        <EntityCard />
      <div ref={benefitsRef}>
      <Benefits />
      </div>
      </div>
      <div ref={whoRef}>
      <WhoIs />
      </div>
        <EfficientPart />

      <div ref={resourcesRef}>
        <ResourcesSection />
      </div>

      <div ref={demoRef}>
        <ContactForm />
      </div>
    </div>
  );
};

export default ICASCO;

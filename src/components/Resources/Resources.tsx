/* eslint-disable react-refresh/only-export-components */
import React, { useEffect, useState } from "react";
import MainNavbar from "../../components/MainNavbar/MainNavbar";
import { useLanguage } from "../../context/LanguageContext";
import Whitepapers from "./Whitepapers";
import Generation from "./Generation";
import Industry from "./Industry";
import Intact from "./Intact";
import Discover from "./Discover";
import IntactPlatForm from "./IntactPlatForm";
import IntactSpark from "./IntactSpark";
import ResourcesForm from "./ResourcesForm";

export const translations = {
  en: {
    title: "Resources",
    subTitle:'Webinar - WhitePaper - Factsheet',
      section1Title: "CASCO Resources",
      section2Title: "Casco Whitepapers ",
      section3Title: "Casco On-Demand Webinars",
      section4Title: "Intact Factsheets",
      
      nav: [
        "WHITEPAPERS",
        "WEBINARS",
        "FACTSHEETS",
        
      ],
    },
    ar: {
      title: "موارد",
      subTitle:'ندوة عبر الإنترنت - ورقة بيضاء - ورقة حقائق',
      section1Title: "موارد كاسكو",
      section2Title: "أوراق كاسكو   ",
      section3Title: "ندوات كاسكو عبر الإنترنت عند الطلب",
      section4Title: "نشرات حقائق سليمة",
        nav: [
      "الأوراق البيضاء ",
      " ندوات عبر الإنترنت",
      "صحائف الحقائق",
    ],
  },
};
const Resources: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [scrolling, setScrolling] = useState(false);
  const isArabic = lang === "ar";

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="w-screen h-auto bg-white font-sans -m-10 relative overflow-hidden"
    >
      {/* Navbar */}
      <MainNavbar scrolling={scrolling} bgColor="transparent" linkColor="#000" />

      {/* Main Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between w-full md:h-[90vh] px-6 md:px-20 py-10">
        {/* النص */}
        <div className="flex flex-col justify-center md:w-1/2 w-full space-y-6 z-10">
          <h2 className="text-5xl md:text-7xl font-bold text-[#333333] leading-snug">
            {t.title}
          </h2>

          <h2 className="text-[#3B99CC] font-semibold text-[18px] leading-[44px] tracking-normal font-poppins">
            {t.subTitle}
          </h2>

          <img
            src="/images/Resourcesimg.png"
            alt="Laptop illustration"
            className={`relative self-end z-10 max-w-[100px] h-[100px] object-contain rotate-[90deg] -translate-y-28 ${
              isArabic ? "translate-x-24 scale-x-[-1]" : "-translate-x-24 scale-x-[-1] scale-y-[-1]"
            }`}
          />
        </div>

        {/* الصورة والمثلث */}
        <div className="relative w-full min-h-[600px] bg-white flex items-center justify-center overflow-hidden">
          {/* SVG Blob Shape */}
          <div
            className="relative"
            style={{
              top: "-50px",
              right: isArabic ? "850px" : "-600px",
            }}
          >
            <svg
              viewBox="0 0 600 600"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`absolute w-[702.32px] h-[684.33px] -top-[289px] -left-[248px] opacity-100 pointer-events-none ${
                isArabic ? "rotate-[40.38deg]" : "rotate-[-120.38deg]"
              }`}
            >
              <defs>
                <linearGradient id="blob-gradient" x1="0" x2="0" y1="1" y2="0">
                  <stop offset="0%" stopColor="#3B99CC" />
                  <stop offset="100%" stopColor="#3B99CC" />
                </linearGradient>
              </defs>

              <path
                d="
                  M441.5,343.5
                  C457,388 438,441 394,467
                  C350,493 290,494 245,473
                  C200,452 164,410 130,368
                  C96,326 78,280 96,234
                  C114,188 162,154 212,126
                  C262,98 322,82 366,108
                  C410,134 426,198 441.5,243.5
                  C457,289 426,299 441.5,343.5
                  C420,520 300,550 10,500
                  C280,600 480,580 220,480
                  Z
                "
                fill="url(#blob-gradient)"
              />
            </svg>
          </div>

          {/* Front Image */}
          <img
            src="/images/Resources.png"
            alt="Laptop illustration"
            className={`relative z-10 max-w-[500px] h-[500px] object-contain ${
              isArabic ? "mr-72 -translate-x-24" : "ml-72 -translate-x-24"
            }`}
          />
        </div>
      </section>
      <div className="">
        
      {/* Section Title */}
      <div className="w-[80%] mx-auto flex items-center gap-3 my-10">
        <div className="bg-[#3B99CC]" style={{ width: "124px", height: "5px" }}></div>
        <h2 className="text-[#333333] font-semibold text-[30px]">{t.section1Title}</h2>
      </div>

      {/* Nav Tabs */}
      <div className="w-full bg-[#F4F4F4]" style={{ height: "80px" }}>
        <div className="flex justify-center items-center gap-10 h-[95px] bg-[#F4F4F4]">
          {t.nav.slice(0, 5).map((item, idx) => (
            <span
              key={idx}
              className={`font-semibold text-[16px] ${
                idx === 0 ? "text-[#3B99CC]" : "text-[#141A1E5C]"
              }`}
            >
              {item}
            </span>
          ))}

          <div className="relative inline-block">
            <span className="relative z-10 text-[#333333] px-4 cursor-pointer font-semibold text-[16px]">
              {t.nav[5]}
            </span>
          </div>
        </div>
      </div>
      </div>

   <div className="w-[80%] mx-auto flex items-center gap-3 my-10">
        <h2 className="text-[#333333] font-semibold text-[30px]">{t.section2Title}</h2>
      </div>

          <Whitepapers/>
          <Whitepapers/>
          <Whitepapers/>
          <Generation/>
          <Whitepapers/>
          <Whitepapers/>
          <Whitepapers/>
          <Industry/>
          <Whitepapers/>
          <Whitepapers/>
          <Whitepapers/>
          <Intact />
          <Whitepapers/>
          <Whitepapers/>
          <Whitepapers/>
             <div className="w-[80%] mx-auto flex items-center gap-3 my-10">
        <h2 className="text-[#333333] font-semibold text-[30px]">{t.section3Title}</h2>
      </div>
        <Whitepapers/>
          <Whitepapers/>
          <Whitepapers/>
          <Discover />
             <div className="w-[80%] mx-auto flex items-center gap-3 my-10">
        <h2 className="text-[#333333] font-semibold text-[30px]">{t.section4Title}</h2>
      </div>
      <IntactPlatForm />
      <IntactSpark />
      <ResourcesForm />
    </div>
    
  );
};

export default Resources;

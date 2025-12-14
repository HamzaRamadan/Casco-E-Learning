import React from "react";
import DecorativeEllipse from "./EllipsSVG";
import { useLanguage } from "../../context/LanguageContext"; 

const OurValues: React.FC = () => {
  const { lang } = useLanguage(); 
  const isArabic = lang === "ar";

  const translations = {
    en: {
      title: "Our Values",
      desc: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
      Faucibus in libero risus semper habitant arcu eget. 
      Et integer facilisi eget diam. Lorem ipsum dolor.`,
      items: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus",
      ],
      tags: ["Innovation", "Excellence", "Collaboration", "Integrity"],
    },
    ar: {
      title: "قيمنا",
      desc: `لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسكينغ إليت. 
      فوسيبيوس في ليبرو ريسوس سيمبر هابيتانت آركو إيغيت. 
      إت إنتيجر فاسيليسي إيغيت ديام. لوريم إيبسوم دولار.`,
      items: [
        "لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسكينغ إليت. فوسيبيوس في ليبرو ريسوس",
        "لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسكينغ إليت. فوسيبيوس في ليبرو ريسوس",
        "لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسكينغ إليت. فوسيبيوس في ليبرو ريسوس",
      ],
      tags: ["الابتكار", "التميز", "التعاون", "النزاهة"],
    },
  };

  const t = translations[lang as "en" | "ar"];

  return (
    <section
      className={`relative w-full h-[70vh] mt-10 mb-10 ${
        isArabic ? "direction-rtl" : "direction-ltr"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* SVGs الديكور زي ما هو */}
      <DecorativeEllipse top="50px" right="180px" rotate={-50} opacity={1} />
      <DecorativeEllipse top="30px" right="170px" rotate={-240} opacity={1} />
      <DecorativeEllipse top="120px" right="550px" rotate={-50} opacity={1} />
      <DecorativeEllipse top="105px" right="530px" rotate={-240} opacity={1} />
      <DecorativeEllipse top="145px" right="780px" rotate={-240} opacity={1} />
      <DecorativeEllipse top="160px" right="800px" rotate={-50} opacity={1} />
      <DecorativeEllipse top="50px" left="360px" rotate={-50} opacity={1} />
      <DecorativeEllipse top="30px" left="380px" rotate={-240} opacity={1} />
      <DecorativeEllipse top="140px" left="180px" rotate={-240} opacity={1} />
      <DecorativeEllipse top="160px" left="160px" rotate={-50} opacity={1} />
      <DecorativeEllipse bottom="120px" right="300px" rotate={-50} opacity={1} />
      <DecorativeEllipse top="105px" right="530px" rotate={-240} opacity={1} />
      <DecorativeEllipse bottom="120px" right="300px" rotate={-50} opacity={1} />
      <DecorativeEllipse bottom="135px" right="290px" rotate={-240} opacity={1} />
      <DecorativeEllipse bottom="100px" right="655px" rotate={-50} opacity={1} />
      <DecorativeEllipse bottom="115px" right="635px" rotate={-240} opacity={1} />

      <div
        className="w-[90%] mx-auto h-full p-8 text-white rounded-2xl relative z-10"
       style={{
  background: "linear-gradient(180deg, #3993C4 0%, #1E4D66 100%)",
  clipPath: isArabic
    ? "polygon(0 0, 100% 0, 100% 50%, 55% 50%, 55% 100%, 0 100%)" 
    : "polygon(0 0, 100% 0, 100% 100%, 45% 100%, 45% 50%, 0 50%)", 
}}


      >
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
            isArabic ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Left Side */}
          <div
            className={`flex flex-col justify-center mb-44 ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            <h2 className="text-[45px] md:text-[45px] font-bold mb-1">
              {t.title}
            </h2>
            <p className="font-lato font-normal text-[16px] leading-8 tracking-normal mb-10 whitespace-pre-line">
              {t.desc}
            </p>
          </div>

          {/* Right Side */}
          <div className={`flex flex-col justify-between ${isArabic ? "text-right" : "text-left"}`}>
            <div className="space-y-4">
              <div className="h-1 w-12 bg-white mt-6"></div>

              {t.items.map((item, idx) => (
                <div key={idx}>
                  <h3 className="text-2xl font-bold font-Lato">
                    {String(idx + 1).padStart(2, "0")}
                  </h3>
                  <p className="font-lato font-medium text-[18px] leading-8 tracking-normal w-[400px] h-[64px] opacity-100">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {t.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`bg-white text-[#3B99CC] px-6 py-2 rounded-full shadow-md text-sm font-extrabold ${
                    idx % 2 === 0 ? "rotate-[-10deg]" : "rotate-[30deg]"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            
          </div>
        </div>
      </div>

      {/* الصورة */}
      <img
        src="images/9838f08e9bc16d64d3bdca0a3dea0e5f.jpg"
        alt="Team working"
        className={`absolute bottom-0 ${
          isArabic ? "right-20" : "left-20"
        } w-[39.5%] h-[48%] object-cover rounded-2xl z-0`}
      />
    </section>
  );
};

export default OurValues;

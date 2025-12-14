/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    title: "Our Mission & Vision",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget diam. Lorem ipsum dolor",
    cards: [
      {
        number: "01",
        heading: "Mission",
        text: "To empower businesses with innovative digital solutions that drive growth and lasting impact.",
      },
      {
        number: "02",
        heading: "Vision",
        text: "To empower businesses with innovative digital solutions that drive growth and lasting impact.",
      },
    ],
  },
  ar: {
    title: "مهمتنا ورؤيتنا",
    description:
      "لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسكينغ إليت. فاوسيبوس إن ليبيرو ريسيم سيمبر هابيتانت أركو إيجيت. إت إنتيجر فاسيليسي إيجيت ديام. لوريم إيبسوم دولار",
    cards: [
      {
        number: "01",
        heading: "المهمة",
        text: "تمكين الشركات من حلول رقمية مبتكرة تدفع النمو وتحقق تأثيرًا مستدامًا.",
      },
      {
        number: "02",
        heading: "الرؤية",
        text: "تمكين الشركات من حلول رقمية مبتكرة تدفع النمو وتحقق تأثيرًا مستدامًا.",
      },
    ],
  },
};

const MissionVision: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section
      className="relative text-white py-32  w-[80%] mx-auto"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/*  (Curved Notches) */}
      <svg
        className="absolute inset-0 w-full h-full z-[-20]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3993C4" />
            <stop offset="100%" stopColor="#1E4D66" />
          </linearGradient>

          <clipPath id="curved-notches" clipPathUnits="objectBoundingBox">
            <path
              d="
                M0,0 
                L0.2,0 Q0.21,0.08 0.22,0.08 L0.78,0.08 Q0.79,0.08 0.8,0 L1,0
                L1,0.3 Q0.995,0.305 0.985,0.32 L0.985,0.68 Q0.995,0.695 1,0.7 L1,1
                L0,1 L0,0.7 Q0.005,0.695 0.015,0.68 L0.015,0.32 Q0.005,0.305 0,0.3 Z
              "
            />
          </clipPath>
        </defs>
        <rect width="100%" height="100%" fill="url(#bgGrad)" clipPath="url(#curved-notches)" />
      </svg>

      {/* المحتوى */}
      <div className="relative container mx-auto px-6 lg:px-16 z-10">
        {/* Title & Description */}
       <div
  className={`text-center lg:text-left lg:w-1/2`}
  dir={lang === "ar" ? "rtl" : "ltr"} 
  style={{ textAlign: lang === "ar" ? "right" : "left" }}
>
  <h1
    className="font-extrabold leading-[100%] text-[#ffffff]"
    style={{ fontFamily: "Lato", fontSize: "70px" }}
  >
    {t.title}
  </h1>

  <p className="font-normal text-[16px] mt-3">{t.description}</p>
</div>


       {/* Circles Images */}
<div className="flex justify-end space-x-4 mt-0 mb-8 relative z-20">
  <img
    src="/images/5927257720241637505.jpg"
    alt="mission"
    className={`w-[250px] h-[300px] object-cover shadow-lg ${
      lang === "ar" ? "-mt-[220px]  ml-5" : "-mt-[290px]"
    }`}
    style={{
      opacity: 1,
      transform: "rotate(0deg)",
      borderBottomLeftRadius: "150px",
      borderBottomRightRadius: "150px",
    }}
  />
  <img
    src="/images/5927257720241637506.jpg"
    alt="vision"
    className={`w-[250px] h-[350px] object-content shadow-lg ${
      lang === "ar" ? "-mt-[283px] " : "-mt-[352px]"
    }`}
    style={{
      opacity: 1,
      transform: "rotate(0deg)",
      borderBottomLeftRadius: "150px",
      borderBottomRightRadius: "150px",
      borderTopLeftRadius: lang === "ar" ? "0px" : "80px",
      borderTopRightRadius: lang === "ar" ? "80px" : "0px",
    }}
  />
</div>

        {/* Cards */}
        <div className="flex justify-center mt-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.cards.map((card) => (
              <div
                key={card.number}
                className={`rounded-xl p-8 shadow-lg w-[400px] ${
                  card.number === "01" ? "bg-[#1D6D99]" : "bg-[#036AA2]"
                }`}
              >
                <h3 className="text-lg font-semibold mb-2 flex flex-col items-start">
                  <span className="font-roboto-mono text-[35px] font-normal mb-5">{card.number}</span>
                  <span
                    className="text-[32px] font-semibold leading-[100%] font-poppins"
                    style={{ width: "124px", height: "48px", lineHeight: "100%", letterSpacing: "0%" }}
                  >
                    {card.heading}
                  </span>
                </h3>
                <p className="text-[18px] font-medium leading-[120%] font-poppins">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;

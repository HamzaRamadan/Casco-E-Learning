/* eslint-disable @typescript-eslint/no-unused-vars */

import React from "react";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
    title: "Our Goals",
    description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br/>
    Faucibus in libero risus semper habitant arcu eget. <br/> 
    Integer facilisi eget diam. Lorem ipsum dolor.`,
    goals: [
      {
        number: "01",
        text: "Lorem ipsum dolor sit amet, consectetur <br/> adipiscing elit. Faucibus in libero risus",
      },
      {
        number: "02",
        text: "Lorem ipsum dolor sit amet, consectetur <br/> adipiscing elit. Faucibus in libero risus",
      },
      {
        number: "03",
        text: "Lorem ipsum dolor sit amet, consectetur <br/> adipiscing elit. Faucibus in libero risus",
      },
    ],
  },
  ar: {
    title: "أهدافنا",
    description: `لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسيسينغ أليت. <br/>
    فوسيبيوس إن ليبرو ريسوس سيمبر هابيتانت أركو إيجيت. <br/>
    إنتيجر فاسيليسي إيجيت ديام. لوريم إيبسوم دولار.`,
    goals: [
      {
        number: "٠١",
        text: "لوريم إيبسوم دولار سيت أميت، <br/> كونسيكتيتور أديبيسيسينغ أليت. فوسيبيوس إن ليبرو ريسوس",
      },
      {
        number: "٠٢",
        text: "لوريم إيبسوم دولار سيت أميت، <br/> كونسيكتيتور أديبيسيسينغ أليت. فوسيبيوس إن ليبرو ريسوس",
      },
      {
        number: "٠٣",
        text: "لوريم إيبسوم دولار سيت أميت، <br/> كونسيكتيتور أديبيسيسينغ أليت. فوسيبيوس إن ليبرو ريسوس",
      },
    ],
  },
};

const OurGoals: React.FC = () => {
  const { lang } = useLanguage();
  const isRTL = lang === "ar";
  const t = translations[lang];

  return (
    <section
      className={`relative overflow-hidden py-16 px-6 md:px-20 flex flex-col md:flex-row items-center bg-[#F4F4F4] ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >

   <div
  className="relative"
  style={{
    top: "-350px",
    [isRTL ? "right" : "left"]: "-50px",
    transform: isRTL ? "scaleX(-1) rotate(50deg)" : "rotate(50deg)",
  }}
>
  <svg
    viewBox="0 0 600 600"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute w-[602.32px] h-[584.33px] -top-[289px] -left-[248px] rotate-[-24.38deg] opacity-100 pointer-events-none"
  >
    <defs>
      <linearGradient id="blob-gradient" x1="0" x2="0" y1="1" y2="0">
        <stop offset="0%" stopColor="rgba(59,153,204,0.3)" />
        <stop offset="100%" stopColor="rgba(26,33,39,0.3)" />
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



      {/* النصوص */}
      <div className="flex-1 md:pr-16">
        <h2
          className="text-3xl md:text-4xl font-bold text-[#333333] mb-4"
          style={{ fontSize: "60px", marginLeft: "30px" }}
        >
          {t.title}
        </h2>

        <p
          className="text-gray-500 mb-8 ml-10"
          dangerouslySetInnerHTML={{ __html: t.description }}
        />

        <div
          className="absolute"
          style={{
            width: "96px",
            height: "8px",
            background: "#333333",
            opacity: 1,
            marginTop: "-15px",
            marginLeft: "30px",
          }}
        />

        <div className="space-y-6 mt-20">
          {t.goals.map((goal, index) => (
            <div key={index}>
              <h3 className="text-xl text-[32px] font-semibold text-[#333333] mb-2">
                {goal.number}
              </h3>

              <p
                className="text-[#333333] font-light"
                dangerouslySetInnerHTML={{ __html: goal.text }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* الصورة */}
      <div className="flex-1 mt-10 md:mt-0 relative">
        <img
          src="/images/OurGoalsImg.png"
          alt="Goal Illustration"
          className="relative z-10 w-full rounded-full bottom-[30px] left-[100px] mx-auto"
        />
      </div>

      <div
        className={`absolute w-[300px] h-[380px] top-[120px] ${
          isRTL ? "left-[220px]" : "right-[42px]"
        } opacity-100 rounded-t-full overflow-hidden`}
        style={{
          background: "linear-gradient(180deg, #1C2830 0%, #3B99CC 100%)",
        }}
      />
    </section>
  );
};

export default OurGoals;

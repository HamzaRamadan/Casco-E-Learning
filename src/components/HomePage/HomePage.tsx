/* eslint-disable react-refresh/only-export-components */
// /* eslint-disable react-refresh/only-export-components */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { ArrowRight, ChevronDown, Dot } from "lucide-react";
// import React, { useContext } from "react";
// import HeroGrid from "../components/HomePage/Part2";
// import Part3 from "../components/HomePage/Part3";
// import Part4 from "../components/HomePage/Part4";
// import MainNavbar from "../components/MainNavbar/MainNavbar";
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { LanguageContext } from "../context/LanguageContext";

// type Props = {
//   /** Background image URL or import */
//   bgImage?: string;
// };

// const images = [
//   "/images/298a4dd7865add740eb6eab743f7e669.jpg",
//   "/images/7eb025e89eb45d2e7c36178af2c0a4a6.jpg",
//   "/images/298a4dd7865add740eb6eab743f7e669.jpg",
//   "/images/9838f08e9bc16d64d3bdca0a3dea0e5f.jpg",
// ];
// export const translations = {
//   en: {
//     title: "Unlock Growth with",
//     subtitle: "Training, Consultation & SaaS Solutions",
//     description:
//       "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
//     button: "Explore Services",
//   },
//   ar: {
//     title: "افتح آفاق النمو مع",
//     subtitle: "التدريب، الاستشارات وحلول SaaS",
//     description:
//       "في iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه المتخصص، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
//     button: "استكشف الخدمات",
//   },
// };

// const HeroLanding: React.FC<Props> = () => {
//   const { lang } = useContext(LanguageContext)!;
//   // ✅ نعمل state عشان نتابع ال scroll
//   const [scrolling, setScrolling] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolling(window.scrollY > 50); // لو نزل أكتر من 50px
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);
//   return (
//     <div className="min-h-screen bg-white">
//       {/* <MainNavbar scrolling={scrolling} /> */}
//       <MainNavbar scrolling={scrolling} bgColor="transparent" />

//       {/* Hero Section */}
//       <div className="w-screen flex items-center justify-center text-white bg-cover bg-center"></div>
//       <div className="w-full min-h-screen relative font-sans -mt-5 overflow-hidden">
//         {/* Background image with overlay */}
//         <div
//           className="absolute inset-0 bg-cover bg-center filter brightness-75"
//           style={{
//             backgroundImage: `url('${images[currentIndex]}')`,
//           }}
//           aria-hidden
//         />

//         {/* Overlay gradient */}
//         <div className="absolute inset-0" aria-hidden>
//           <div
//             className="absolute inset-0
//             bg-[linear-gradient(161.38deg,rgba(36,36,36,0.44)_2.33%,rgba(59,153,204,0.44)_87.4%)]"
//           />
//         </div>
//         <div
//           className="absolute opacity-100"
//           style={{
//             top: "0px",
//             left: "0px",
//             width: "699px",
//             height: "919px",
//             background:
//               "linear-gradient(161.38deg, rgba(36, 36, 36, 0.44) 2.33%, rgba(59, 153, 204, 0.44) 87.4%)",
//             clipPath: "polygon(0 0, 20% 0, 100% 100%, 0 100%)",
//           }}
//         />

//         {/* خطين جنب بعض */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div
//             className="absolute w-[84px] h-[1104px] opacity-100"
//             style={{
//               top: "-100px",
//               left: "550px",
//               background:
//                 "linear-gradient(180deg, rgba(59,153,204,0.49) 0%, rgba(0,0,0,0.25) 22.12%)",
//               transform: "rotate(28.96deg)",
//             }}
//           />
//           <div
//             className="absolute w-[84px] h-[1184px] opacity-100"
//             style={{
//               top: "-100px",
//               left: "624px",
//               background:
//                 "linear-gradient(180deg, rgba(59,153,204,0.49) 0%, rgba(0,0,0,0.25) 100%)",
//               transform: "rotate(28.96deg)",
//             }}
//           />
//         </div>

//         {/* Center content */}
//         <div className="relative z-20 max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 h-[calc(100vh-120px)] flex items-center">
//           <div className="max-w-xl">
//             <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold font-Rubik leading-tight tracking-[1px] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
//               {translations[lang].title}
//               <br />
//               {translations[lang].subtitle}
//             </h1>

//             <p className="mt-6 mb-8 text-base font-poppins font-normal max-w-[500px] h-[81px] sm:text-lg text-white/85 max-w-md">
//               {translations[lang].description}
//             </p>

//             <Link to="/services">
//               <button className="flex items-center h-[59px] rounded-full overflow-hidden bg-gradient-to-r from-[#3B99CC] to-[#1D2026] text-white font-rubik font-medium text-[17px] leading-[32px] tracking-[-0.6px] shadow-md hover:opacity-90 transition">
//                 {/* النص */}
//                 <span className="px-6">{translations[lang].button}</span>

//                 {/* الدائرة بتاعة السهم */}
//                 <div className="w-[58px] h-[58px] rounded-full flex items-center justify-center bg-gradient-to-b from-[#3B99CC] to-[#243E50]">
//                   {lang === "ar" ? (
//                     <ArrowRight
//                       size={28}
//                       strokeWidth={2.2}
//                       color="#fff"
//                       className="rotate-180" // عكس الاتجاه
//                     />
//                   ) : (
//                     <ArrowRight size={28} strokeWidth={2.2} color="#fff" />
//                   )}
//                 </div>
//               </button>
//             </Link>
//           </div>
//         </div>

//         {/* الأسهم في النص */}
//         <div className="absolute z-10 left-1/2 transform -translate-x-1/2 bottom-8">
//           <div className="flex flex-col items-center gap-1 text-white">
//             <ChevronDown
//               size={25}
//               className="-mb-3 opacity-20"
//               strokeWidth={3}
//             />
//             <ChevronDown
//               size={25}
//               className="-mb-3 opacity-60"
//               strokeWidth={3}
//             />
//             <ChevronDown size={25} strokeWidth={3} />
//           </div>
//         </div>

//         {/* الدوتس في اليمين */}
//         <div className="absolute z-10 right-8 bottom-8">
//           <div
//             className={`flex items-center text-white -space-x-[20px] ${
//               lang === "ar" ? "flex-row-reverse" : "flex-row"
//             }`}
//           >
//             {images.map((_, idx) => (
//               <Dot
//                 key={idx}
//                 size={45}
//                 className={idx === currentIndex ? "text-[#3B99CC]" : ""}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* باقي الأقسام */}
//       <HeroGrid />
//       <Part3 />
//       < Part4/>
//     </div>
//   );
// };

// export default HeroLanding;

import { ArrowRight, ChevronDown, Dot } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import HeroGrid from "./Part2";
import Part3 from "./Part3";
import Part4 from "./Part4";
import MainNavbar from "../MainNavbar/MainNavbar";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../context/LanguageContext";

type Props = {
  /** Background image URL or import */
  bgImage?: string;
};

const images = [
  "/images/298a4dd7865add740eb6eab743f7e669.jpg",
  "/images/7eb025e89eb45d2e7c36178af2c0a4a6.jpg",
  "/images/298a4dd7865add740eb6eab743f7e669.jpg",
  "/images/9838f08e9bc16d64d3bdca0a3dea0e5f.jpg",
];

export const translations = {
  en: {
    title: "Unlock Growth with",
    subtitle: "Training, Consultation & SaaS Solutions",
    description:
      "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
    button: "Explore Services",
  },
  ar: {
    title: "افتح آفاق النمو مع",
    subtitle: "التدريب، الاستشارات وحلول SaaS",
    description:
      "في iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه المتخصص، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
    button: "استكشف الخدمات",
  },
};

const HeroLanding: React.FC<Props> = () => {
  const { lang } = useContext(LanguageContext)!;

  const [scrolling, setScrolling] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // تغيير الصور أوتوماتيك
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // متابعة الاسكرول
  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <MainNavbar scrolling={scrolling} bgColor="transparent" />

      {/* Hero Section */}
      <div className="w-screen flex items-center justify-center text-white bg-cover bg-center"></div>
      <div className="w-full min-h-screen relative font-sans -mt-5 overflow-hidden">
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center filter brightness-75"
          style={{
            backgroundImage: `url('${images[currentIndex]}')`,
          }}
          aria-hidden
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0" aria-hidden>
          <div
            className="absolute inset-0
            bg-[linear-gradient(161.38deg,rgba(36,36,36,0.44)_2.33%,rgba(59,153,204,0.44)_87.4%)]"
          />
        </div>
        <div
          className="absolute opacity-100 hidden lg:block"
          style={{
            top: "0px",
            left: "0px",
            width: "699px",
            height: "919px",
            background:
              "linear-gradient(161.38deg, rgba(36, 36, 36, 0.44) 2.33%, rgba(59, 153, 204, 0.44) 87.4%)",
            clipPath: "polygon(0 0, 20% 0, 100% 100%, 0 100%)",
          }}
        />

        {/* الخطين جنب بعض */}
        <div className="absolute inset-0 overflow-hidden hidden lg:block">
          <div
            className="absolute w-[84px] h-[1104px] opacity-100"
            style={{
              top: "-100px",
              left: "550px",
              background:
                "linear-gradient(180deg, rgba(59,153,204,0.49) 0%, rgba(0,0,0,0.25) 22.12%)",
              transform: "rotate(28.96deg)",
            }}
          />
          <div
            className="absolute w-[84px] h-[1184px] opacity-100"
            style={{
              top: "-100px",
              left: "624px",
              background:
                "linear-gradient(180deg, rgba(59,153,204,0.49) 0%, rgba(0,0,0,0.25) 100%)",
              transform: "rotate(28.96deg)",
            }}
          />
        </div>

        {/* Center content */}
        <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 h-[calc(100vh-120px)] flex items-center">
          <div
            className="max-w-xl w-full
      text-center md:text-left
      flex flex-col
      items-center md:items-start
      mx-auto md:mx-16"
          >
            {/* العنوان */}
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold font-Rubik leading-tight tracking-[1px] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
              <span className="block md:inline">
                {translations[lang].title}
              </span>
              <span className="block max-w-[90%] sm:max-w-[600px] text-lg sm:text-xl md:text-3xl">
                {translations[lang].subtitle}
              </span>
            </h1>

            {/* الوصف */}
            <p
              className="mt-3 md:mt-6 mb-5 md:mb-8 
             text-xs sm:text-sm md:text-lg 
             font-poppins font-normal text-white/85
             max-w-[65%] sm:max-w-[420px] lg:max-w-md 
             mx-auto md:mx-0 
             leading-relaxed break-words text-center sm:text-start"
            >
              {translations[lang].description}
            </p>

            {/* الزرار */}
            <div className="flex justify-center md:justify-start w-full">
              <Link to="/services">
                <button className="flex items-center h-[59px] rounded-full overflow-hidden bg-gradient-to-r from-[#3B99CC] to-[#1D2026] text-white font-rubik font-medium text-[17px] leading-[32px] tracking-[-0.6px] shadow-md hover:opacity-90 transition">
                  {/* النص */}
                  <span className="px-6">{translations[lang].button}</span>

                  {/* الدائرة بتاعة السهم */}
                  <div className="w-[58px] h-[58px] rounded-full flex items-center justify-center bg-gradient-to-b from-[#3B99CC] to-[#243E50]">
                    {lang === "ar" ? (
                      <ArrowRight
                        size={28}
                        strokeWidth={2.2}
                        color="#fff"
                        className="rotate-180"
                      />
                    ) : (
                      <ArrowRight size={28} strokeWidth={2.2} color="#fff" />
                    )}
                  </div>
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* الأسهم في النص */}
        <div className="absolute z-10 left-1/2 transform -translate-x-1/2 bottom-6 sm:bottom-8">
          <div className="flex flex-col items-center gap-1 text-white">
            <ChevronDown
              size={20}
              className="-mb-2 opacity-20"
              strokeWidth={3}
            />
            <ChevronDown
              size={22}
              className="-mb-2 opacity-60"
              strokeWidth={3}
            />
            <ChevronDown size={24} strokeWidth={3} />
          </div>
        </div>

        {/* الدوتس في اليمين */}
        <div className="absolute z-10 right-4 sm:right-6 md:right-8 bottom-6 sm:bottom-8">
          <div
            className={`flex items-center text-white -space-x-[12px] sm:-space-x-[16px] md:-space-x-[20px] ${
              lang === "ar" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {images.map((_, idx) => (
              <Dot
                key={idx}
                size={28}
                className={idx === currentIndex ? "text-[#3B99CC]" : ""}
              />
            ))}
          </div>
        </div>
      </div>

      {/* باقي الأقسام */}
      <HeroGrid />
      <Part3 />
      <Part4 />
    </div>
  );
};

export default HeroLanding;

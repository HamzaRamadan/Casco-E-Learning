// /* eslint-disable react-refresh/only-export-components */
// import React, { useEffect, useRef, useState } from "react";
// import MainNavbar from "../../components/MainNavbar/MainNavbar";
// import { useLanguage } from "../../context/LanguageContext";
// import Flexible from "./Flexible";
// import Video from "./Video";
// import Community from "./Community";
// import FAQS from "./FAQS";
// import ContactForm from "../TrainingPage/ContactForm";
// import BlueSection from "./Blue";

// export const translations = {
//   en: {
//     title: "Intact Platform Software for the Audit and Certification Sector",
//     description:
//       "The Intact Platform is the leading cloud and on-premise Enterprise Resource Planning (ERP) solution for audits, assessments, certification, accreditation, and standards worldwide. It goes beyond other audit collection tools on the market with a full solution approach that helps you manage communications, business goals, and personnel. The Intact Platform is unsurpassed in functionality and features a fully modular end-to-end workflow that is easily scalable.",
//     button: "GET STARTED TODAY",
//     nav: [
//       "YOUR NEEDS COVERED",
//       "HIGHLIGHTS",
//       "CASCO PLATFORM",
//       "WEBINARS",
//       "COMMUNITY",
//       "FAQ’S",
//       "BOOK A DEMO",
//     ],
//     titleNeeds: "All Needs Covered",
//     desc: `Whether you are a local hero or a global player, we can help you drive your efficiency,
//       profitability, and integrity. The Intact Platform standardizes your workflow, allows for smooth
//       interaction with clients and stakeholders, and helps you to expand your service offerings and
//       solve problems in real-time.`,
//     cards: [
//       "Audits & Certification",
//       "Accreditation Management",
//       "Supplier Audits",
//       "Inspection & Assessment",
//       "Training & Competence",
//     ],
//     blueSection: {
//       title: "Casco Platform Benefits – Facts and Figures",
//       subtitle: "Casco Platform ROI Whitepaper",
//       description:
//         "The Intact Platform is the leading cloud and on-premise Enterprise Resource Planning (ERP) solution for audits, assessments, certification, accreditation, and standards worldwide.",
//       button: "DOWNLOAD WHITEPAPER",
//     },
//   },
//   ar: {
//     title: "منصة Intact لبرامج التدقيق ومنح الشهادات",
//     description:
//       "تُعد منصة Intact الحل الرائد على السحابة أو داخل المؤسسات لإدارة عمليات التدقيق، والتقييم، ومنح الشهادات، والاعتماد، والمعايير في جميع أنحاء العالم. تتجاوز المنصة الأدوات التقليدية من خلال نهج متكامل يساعدك في إدارة التواصل والأهداف التجارية والموظفين. كما تتميز بوظائف لا مثيل لها وسير عمل معياري بالكامل قابل للتوسع بسهولة.",
//     button: "ابدأ الآن",
//     nav: [
//       "احتياجاتك مغطاة",
//       "أبرز المزايا",
//       "منصة كاسكو",
//       "الندوات عبر الإنترنت",
//       "المجتمع",
//       "الأسئلة الشائعة",
//       "احجز عرضًا توضيحيًا",
//     ],
//     titleNeeds: "جميع احتياجاتك مغطاة",
//     desc: `سواء كنت رائدًا محليًا أو لاعبًا عالميًا، يمكننا مساعدتك في تعزيز الكفاءة والربحية والنزاهة.
//       تعمل منصة Intact على توحيد سير عملك، وتمكنك من التفاعل السلس مع العملاء وأصحاب المصلحة،
//       كما تساعدك على توسيع خدماتك وحل المشكلات في الوقت الفعلي.`,
//     cards: [
//       "التدقيق ومنح الشهادات",
//       "إدارة الاعتماد",
//       "تدقيق الموردين",
//       "الفحص والتقييم",
//       "التدريب والكفاءة",
//     ],
//     blueSection: {
//       title: "فوائد منصة كاسكو – حقائق وأرقام",
//       subtitle: "الورقة البيضاء لعائد الاستثمار لمنصة كاسكو",
//       description:
//         "تُعد منصة Intact الحل الرائد على السحابة أو داخل المؤسسات لإدارة التدقيق، والتقييم، ومنح الشهادات، والاعتماد، والمعايير على مستوى العالم.",
//       button: "تحميل الورقة البيضاء",
//     },
//   },
// };

// const Tailored: React.FC = () => {
//   const { lang } = useLanguage();
//   const t = translations[lang];
//   const [scrolling, setScrolling] = useState(false);
//   const [isSticky, setIsSticky] = useState(false);
//   const [activeTab, setActiveTab] = useState(0);
//   const isArabic = lang === "ar";

//   // ✅ refs واضحة
//   const overviewRef = useRef<HTMLDivElement>(null);
//   const highlightsRef = useRef<HTMLDivElement>(null);
//   const benefitsRef = useRef<HTMLDivElement>(null);
//   const whoRef = useRef<HTMLDivElement>(null);
//   const resourcesRef = useRef<HTMLDivElement>(null);
//   const faqRef = useRef<HTMLDivElement>(null);
//   const bookDemoRef = useRef<HTMLDivElement>(null);
//   const tabsRef = useRef<HTMLDivElement>(null);

//   // ✅ sections array بالترتيب
//   const sections = [
//     { title: t.nav[0], ref: overviewRef },
//     { title: t.nav[1], ref: highlightsRef },
//     { title: t.nav[2], ref: benefitsRef },
//     { title: t.nav[3], ref: whoRef },
//     { title: t.nav[4], ref: resourcesRef },
//     { title: t.nav[5], ref: faqRef },
//     { title: t.nav[6], ref: bookDemoRef },
//   ];

//   // ✅ التحكم في Sticky وActive Tab أثناء السكروول
//   useEffect(() => {
//     const handleScroll = () => {
//       if (!tabsRef.current) return;

//       const rect = tabsRef.current.getBoundingClientRect();
//       setIsSticky(rect.top <= 80);

//       sections.forEach((item, idx) => {
//         const el = item.ref.current;
//         if (el) {
//           const offsetTop = el.offsetTop - 200;
//           const offsetBottom = offsetTop + el.offsetHeight;
//           if (window.scrollY >= offsetTop && window.scrollY < offsetBottom) {
//             setActiveTab(idx);
//           }
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [sections]);

//   // ✅ scroll function
//     const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {

//     if (!ref.current) return;
//     const yOffset = -100; // عشان الـ Navbar
//     const y =
//       ref.current.getBoundingClientRect().top + window.scrollY + yOffset;
//     window.scrollTo({ top: y, behavior: "smooth" });
//   };

//   useEffect(() => {
//     const handleScroll = () => setScrolling(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div
//       dir={isArabic ? "rtl" : "ltr"}
//       className="w-screen h-auto bg-white font-sans -m-10 relative overflow-hidden"
//     >
//       {/* Navbar */}
//       <MainNavbar
//         scrolling={scrolling}
//         bgColor="transparent"
//         linkColor="#000"
//       />

//       {/* Main Section */}
//       <section className="relative flex flex-col md:flex-row items-center justify-between w-full md:h-[90vh] px-6 md:px-20 py-20">
//         <div className="flex flex-col justify-center md:w-1/2 w-full space-y-6 z-10">
//           <h2 className="text-3xl md:text-4xl font-bold text-[#333333] leading-snug">
//             {t.title}
//           </h2>
//           <p className="font-normal text-[16px] leading-[30px] tracking-[0] max-w-[600px] text-[#333333]">
//             {t.description}
//           </p>
//           <button className="bg-[#3B99CC] text-white font-semibold text-sm px-6 py-3 rounded transition duration-300 hover:bg-[#318ab8] w-fit">
//             {t.button}
//           </button>
//         </div>

//         {/* الصورة والمثلث */}
//         <div
//           className={`relative md:w-1/2 w-full flex items-end mt-10 md:mt-0 ${
//             isArabic ? "justify-start" : "justify-end"
//           }`}
//         >
//           <div
//             className={`absolute top-[15px] w-[600px] h-[503px] bg-[#3B99CC] z-0 ${
//               isArabic
//                 ? "left-[-100px] [clip-path:polygon(0_0,100%_100%,0_100%)]"
//                 : "right-[-100px] [clip-path:polygon(100%_0,0%_100%,100%_100%)]"
//             }`}
//           ></div>
//           <img
//             src="/images/298a4dd7865add740eb6eab743f7e669.jpg"
//             alt="Laptop showing software"
//             className={`relative z-20 max-w-[550px] h-[600px] md:max-w-[600px] object-contain translate-y-[50px] ${
//               isArabic ? "-translate-x-[260px]" : "translate-x-[200px]"
//             }`}
//           />
//         </div>
//       </section>

//       {/* Tabs */}
//       <div
//         ref={tabsRef}
//         className={`w-full bg-[#F4F4F4] transition-all duration-300 ${
//           isSticky ? "fixed top-[80px] left-0 z-30 shadow-md" : ""
//         }`}
//       >
//         <div className="flex justify-center items-center gap-10 h-[80px]">
//           {sections.map((item, idx) => (
//             <span
//               key={idx}
//               onClick={() => scrollToSection(item.ref)}
//               className={`cursor-pointer font-semibold text-[16px] transition-all ${
//                 activeTab === idx ? "text-[#3B99CC]" : "text-[#141A1E5C]"
//               } ${
//                 idx === sections.length - 1
//                   ? "bg-[#3B99CC]/10 px-4 py-2 rounded-md"
//                   : ""
//               }`}
//             >
//               {item.title}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Sections */}
//       <div ref={overviewRef}>
//         <div className="my-20 px-4 text-center">
//           <h2 className="text-[#333333] font-semibold text-[25px]">
//             {t.titleNeeds}
//           </h2>
//           <p className="text-[#333333] text-[18px] max-w-[1026px] mx-auto">
//             {t.desc}
//           </p>
//         </div>
//       </div>

//       <div ref={highlightsRef}>
//         <BlueSection />
//       </div>

//       <div ref={benefitsRef}>
//         <Flexible />
//       </div>

//       <div ref={whoRef}>
//         <Video />
//       </div>

//       <div ref={resourcesRef}>
//         <Community />
//       </div>

//       <div ref={faqRef}>
//         <FAQS />
//       </div>

//       <div ref={bookDemoRef}>
//         <ContactForm />
//       </div>
//     </div>
//   );
// };

// export default Tailored;




/* eslint-disable react-refresh/only-export-components */
import React, { useEffect, useRef, useState } from "react";
import MainNavbar from "../../components/MainNavbar/MainNavbar";
import { useLanguage } from "../../context/LanguageContext";
import Flexible from "./Flexible";
import Video from "./Video";
import Community from "./Community";
import FAQS from "./FAQS";
import ContactForm from "../TrainingPage/ContactForm";
import BlueSection from "./Blue";

export const translations = {
  en: {
    title: "Intact Platform Software for the Audit and Certification Sector",
    description:
      "The Intact Platform is the leading cloud and on-premise Enterprise Resource Planning (ERP) solution for audits, assessments, certification, accreditation, and standards worldwide. It goes beyond other audit collection tools on the market with a full solution approach that helps you manage communications, business goals, and personnel. The Intact Platform is unsurpassed in functionality and features a fully modular end-to-end workflow that is easily scalable.",
    button: "GET STARTED TODAY",
    nav: [
      "YOUR NEEDS COVERED",
      "HIGHLIGHTS",
      "CASCO PLATFORM",
      "WEBINARS",
      "COMMUNITY",
      "FAQ’S",
      "BOOK A DEMO",
    ],
    titleNeeds: "All Needs Covered",
    desc: `Whether you are a local hero or a global player, we can help you drive your efficiency,
      profitability, and integrity. The Intact Platform standardizes your workflow, allows for smooth
      interaction with clients and stakeholders, and helps you to expand your service offerings and
      solve problems in real-time.`,
    cards: [
      "Audits & Certification",
      "Accreditation Management",
      "Supplier Audits",
      "Inspection & Assessment",
      "Training & Competence",
    ],
    blueSection: {
      title: "Casco Platform Benefits – Facts and Figures",
      subtitle: "Casco Platform ROI Whitepaper",
      description:
        "The Intact Platform is the leading cloud and on-premise Enterprise Resource Planning (ERP) solution for audits, assessments, certification, accreditation, and standards worldwide.",
      button: "DOWNLOAD WHITEPAPER",
    },
  },
  ar: {
    title: "منصة Intact لبرامج التدقيق ومنح الشهادات",
    description:
      "تُعد منصة Intact الحل الرائد على السحابة أو داخل المؤسسات لإدارة عمليات التدقيق، والتقييم، ومنح الشهادات، والاعتماد، والمعايير في جميع أنحاء العالم. تتجاوز المنصة الأدوات التقليدية من خلال نهج متكامل يساعدك في إدارة التواصل والأهداف التجارية والموظفين. كما تتميز بوظائف لا مثيل لها وسير عمل معياري بالكامل قابل للتوسع بسهولة.",
    button: "ابدأ الآن",
    nav: [
      "احتياجاتك مغطاة",
      "أبرز المزايا",
      "منصة كاسكو",
      "الندوات عبر الإنترنت",
      "المجتمع",
      "الأسئلة الشائعة",
      "احجز عرضًا توضيحيًا",
    ],
    titleNeeds: "جميع احتياجاتك مغطاة",
    desc: `سواء كنت رائدًا محليًا أو لاعبًا عالميًا، يمكننا مساعدتك في تعزيز الكفاءة والربحية والنزاهة.
      تعمل منصة Intact على توحيد سير عملك، وتمكنك من التفاعل السلس مع العملاء وأصحاب المصلحة،
      كما تساعدك على توسيع خدماتك وحل المشكلات في الوقت الفعلي.`,
    cards: [
      "التدقيق ومنح الشهادات",
      "إدارة الاعتماد",
      "تدقيق الموردين",
      "الفحص والتقييم",
      "التدريب والكفاءة",
    ],
    blueSection: {
      title: "فوائد منصة كاسكو – حقائق وأرقام",
      subtitle: "الورقة البيضاء لعائد الاستثمار لمنصة كاسكو",
      description:
        "تُعد منصة Intact الحل الرائد على السحابة أو داخل المؤسسات لإدارة التدقيق، والتقييم، ومنح الشهادات، والاعتماد، والمعايير على مستوى العالم.",
      button: "تحميل الورقة البيضاء",
    },
  },
};

const Tailored: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [scrolling, setScrolling] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const isArabic = lang === "ar";

  // ✅ refs
  const overviewRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const whoRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const bookDemoRef = useRef<HTMLDivElement>(null);

  // ✅ sections array
  const sections = [
    { title: t.nav[0], ref: overviewRef },
    { title: t.nav[1], ref: highlightsRef },
    { title: t.nav[2], ref: benefitsRef },
    { title: t.nav[3], ref: whoRef },
    { title: t.nav[4], ref: resourcesRef },
    { title: t.nav[5], ref: faqRef },
    { title: t.nav[6], ref: bookDemoRef },
  ];

  // ✅ scroll state
  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Sticky logic like ICASCO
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

      // Active tab while scrolling
      sections.forEach((item, idx) => {
        const el = item.ref.current;
        if (el) {
          const offsetTop = el.offsetTop - 200;
          const offsetBottom = offsetTop + el.offsetHeight;
          if (window.scrollY >= offsetTop && window.scrollY < offsetBottom) {
            setActiveTab(idx);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tabsTop, sections]);

  // ✅ Scroll to section
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return;
    const yOffset = -100; // adjust for navbar height
    const y = ref.current.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="w-screen h-auto bg-white font-sans -m-10 relative overflow-hidden"
    >
      {/* Navbar */}
      <MainNavbar scrolling={scrolling} bgColor="transparent" linkColor="#000" />

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between w-full md:h-[90vh] px-6 md:px-20 py-20">
        <div className="flex flex-col justify-center md:w-1/2 w-full space-y-6 z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#333333] leading-snug">
            {t.title}
          </h2>
          <p className="font-normal text-[16px] leading-[30px] tracking-[0] max-w-[600px] text-[#333333]">
            {t.description}
          </p>
          <button className="bg-[#3B99CC] text-white font-semibold text-sm px-6 py-3 rounded transition duration-300 hover:bg-[#318ab8] w-fit">
            {t.button}
          </button>
        </div>

        {/* Image and Shape */}
        <div
          className={`relative md:w-1/2 w-full flex items-end mt-10 md:mt-0 ${
            isArabic ? "justify-start" : "justify-end"
          }`}
        >
          <div
            className={`absolute top-[15px] w-[600px] h-[503px] bg-[#3B99CC] z-0 ${
              isArabic
                ? "left-[-100px] [clip-path:polygon(0_0,100%_100%,0_100%)]"
                : "right-[-100px] [clip-path:polygon(100%_0,0%_100%,100%_100%)]"
            }`}
          ></div>
          <img
            src="/images/298a4dd7865add740eb6eab743f7e669.jpg"
            alt="Laptop showing software"
            className={`relative z-20 max-w-[550px] h-[600px] md:max-w-[600px] object-contain translate-y-[50px] ${
              isArabic ? "-translate-x-[260px]" : "translate-x-[200px]"
            }`}
          />
        </div>
      </section>

      {/* Tabs Section */}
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
                activeTab === idx
                  ? "text-[#3B99CC]"
                  : "text-[#141A1E5C] hover:text-[#3B99CC]"
              }`}
            >
              {item.title}
            </span>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div ref={overviewRef} className="my-20 px-4 text-center">
        <h2 className="text-[#333333] font-semibold text-[25px]">{t.titleNeeds}</h2>
        <p className="text-[#333333] text-[18px] max-w-[1026px] mx-auto">{t.desc}</p>
      </div>

      <div ref={highlightsRef}>
        <BlueSection />
      </div>

      <div ref={benefitsRef}>
        <Flexible />
      </div>

      <div ref={whoRef}>
        <Video />
      </div>

      <div ref={resourcesRef}>
        <Community />
      </div>

      <div ref={faqRef}>
        <FAQS />
      </div>

      <div ref={bookDemoRef}>
        <ContactForm />
      </div>
    </div>
  );
};

export default Tailored;

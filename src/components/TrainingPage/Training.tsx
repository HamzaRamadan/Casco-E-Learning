
/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import MainNavbar from "../../components/MainNavbar/MainNavbar";
import { useLanguage } from "../../context/LanguageContext";
import { ArrowRight, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import Management from "./LeftPart";
import RightPart from "./RightPart";
import ContactForm from "./ContactForm";
import { useNavigate } from "react-router-dom";

type Props = {
  bgImage?: string;
};

export const translations = {
  en: {
    title: "Training",
    subTitle: "Management Systems & Assurance Training",
    helpTitle: "Need Help Or Have A Question?",
    email: "Email",
    request: "Send us a request",
    learnMore: "Learn More & Sign Up",
    mainHeading: "Management Systems & Assurance Training",
    intro1:
      "At CASCO, we provide professional training programs that empower individuals and organizations to meet international standards, enhance business processes, and achieve compliance with industry requirements.",
    intro2: "Our training covers a wide range of topics, including:",
    topics: [
      "International and regional regulatory updates",
      "Customer and legal compliance requirements",
      "Good manufacturing practices",
      "Quality management systems certification",
      "Emerging technologies and market trends",
      "Sourcing and development essentials",
    ],
    methodsIntro: "We deliver our courses through flexible learning methods:",
    methods: [
      "Self-paced eLearning",
      "Instructor-led sessions (scheduled at our centers)",
      "Virtual instructor-led programs",
      "Customized in-house training solutions",
    ],
    conclusion:
      "Our programs range from short introductory webinars to advanced five-day IRCA-registered Lead Auditor Courses, designed for professionals responsible for system implementation and auditing. Led by expert trainers and practicing auditors, our courses ensure you stay up to date with the latest standards, industry practices, and compliance requirements.",
       needHelp: "Need help or have a question?",
  sendRequest: "Send us a request",
  },
  ar: {
    title: "تدريب",
    subTitle: "تدريب أنظمة الإدارة وضمان الجودة",
    helpTitle: "هل تحتاج إلى مساعدة أو لديك سؤال؟",
    email: "البريد الإلكتروني",
    request: "أرسل لنا طلبًا",
    learnMore: "اعرف المزيد وسجل",
    mainHeading: "تدريب أنظمة الإدارة وضمان الجودة",
    intro1:
      "في شركة كاسكو، نقدم برامج تدريبية احترافية تمكّن الأفراد والمؤسسات من تحقيق المعايير الدولية، وتعزيز العمليات التجارية، والالتزام بمتطلبات الصناعة.",
    intro2: "يغطي التدريب لدينا مجموعة واسعة من الموضوعات، بما في ذلك:",
    topics: [
      "أحدث التحديثات التنظيمية الدولية والإقليمية",
      "متطلبات العملاء والامتثال القانوني",
      "ممارسات التصنيع الجيدة",
      "شهادات أنظمة إدارة الجودة",
      "التقنيات الناشئة واتجاهات السوق",
      "أساسيات التوريد والتطوير",
    ],
    methodsIntro: "نقدم دوراتنا من خلال طرق تعلم مرنة تشمل:",
    methods: [
      "التعلم الذاتي عبر الإنترنت",
      "جلسات يقودها مدربون (في مراكزنا)",
      "برامج افتراضية بإشراف مدربين معتمدين",
      "حلول تدريب مخصصة داخل المؤسسات",
    ],
    conclusion:
      "تتراوح برامجنا من ندوات تعريفية قصيرة إلى دورات متقدمة لمدة خمسة أيام معتمدة من IRCA لقادة المراجعين، والمخصصة للمهنيين المسؤولين عن تنفيذ الأنظمة والتدقيق عليها. يتم تقديم الدورات بواسطة مدربين خبراء ومراجعين ممارسين لضمان مواكبتك لأحدث المعايير والممارسات الصناعية ومتطلبات الامتثال.",
        needHelp: "هل تحتاج مساعدة أو لديك سؤال؟",
  sendRequest: "أرسل لنا طلبًا",

  },
};

const Training: React.FC<Props> = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";
  const [scrolling, setScrolling] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-white">
      <MainNavbar scrolling={scrolling} bgColor="transparent" />

      {/* Hero Section */}
      <div className="w-screen flex items-center justify-center text-white bg-cover bg-center">
        <div className="w-full min-h-screen relative font-sans -mt-5 overflow-hidden">
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center filter brightness-75"
            style={{
              backgroundImage: `url("/images/cf7a03f0c8434dfdf455c82317830fa7 (1).jpg")`,
            }}
            aria-hidden
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(23, 35, 43, 0.6) 23.56%, rgba(59, 153, 204, 0.6) 100%)",
            }}
          />

          {/* Title */}
          <div className="relative z-10 w-full h-screen flex justify-center items-center text-center px-4">
            <h2
              className="font-semibold"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "80px",
              }}
            >
              {t.title}
            </h2>
          </div>

          {/* ✅ White shapes under image */}
          <div
            className={`absolute bottom-10 ${
              isArabic ? "right-0" : "left-0"
            } w-[40%] md:w-[40%] bg-white p-6 shadow-lg`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
              height: "100px",
            }}
          />
          <div
            className={`absolute bottom-0 ${
              isArabic ? "right-0" : "left-0"
            } w-[50%] md:w-[50%] bg-white p-6 shadow-lg`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
              height: "90px",
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <section className="-mt-12 mb-10 px-6 bg-[#fff] relative z-20">
        <div
          className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          {/* النصوص */}
          <div>
            <h3 className="text-[#3B99CC] text-[22px] font-bold -mt-4 ">
              {t.mainHeading}
            </h3>

            <p className="mb-4 text-[#333] leading-[30px]">{t.intro1}</p>

            <p className="mb-2 text-[#333] leading-[30px]">{t.intro2}</p>

            <ul className="list-disc list-inside mb-6">
              {t.topics.map((item, i) => (
                <li key={i} className="text-[#333] leading-[30px]">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mb-2 text-[#333] leading-[30px]">{t.methodsIntro}</p>

            <ul className="list-disc list-inside mb-6">
              {t.methods.map((item, i) => (
                <li key={i} className="text-[#333] leading-[30px]">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mb-20 text-[#333] leading-[30px]">{t.conclusion}</p>

            {/*  Management component */}
            <Management />
          </div>

          {/* الجزء اليمين */}
          <section>
            <div
              className={`flex items-center w-[80%] h-[13%] px-6 mt-20 bg-cover bg-center relative ${
                isArabic ? "mr-auto ml-0" : "ml-auto mr-0"
              }`}
              style={{
                backgroundImage: `
        url("/images/TrainingCard.png"),
        linear-gradient(180deg, rgba(59,153,204) 0%, rgba(30,77,102) 100%)
      `,
              }}
            >
              <div
                className={`${
                  isArabic ? "text-right" : "text-start"
                } text-white`}
              >
                <h2
                  className="font-bold mb-6 px-3"
                  style={{ fontSize: "25px" }}
                >
                  {t.helpTitle}
                </h2>

                <div
                  className={`flex items-center gap-3 mb-10 cursor-pointer ${
                    isArabic
                      ? "flex-row-reverse justify-end text-right"
                      : "justify-start text-left"
                  }`}
                >
                  {/* الأيقونة */}
                  <div
                    className={`w-14 h-14 rounded-full bg-[#141A1E5C] flex items-center justify-center ${
                      isArabic ? "order-2" : "order-1"
                    }`}
                  >
                    <Mail className="text-white w-7 h-7" />
                  </div>

                  {/* النص */}
                  <div className={`${isArabic ? "order-1" : "order-2"}`}>
                    <p className="font-semibold">{t.email}</p>
                    <p className="text-white/90">info@Casco.com</p>
                  </div>
                </div>

                <button className="bg-[#3B99CC] transition px-10 py-3 font-semibold shadow-lg">
                  {t.request}
                </button>
              </div>
            </div>

            {/* أيقونات */}
            <div
              className={`mt-12 flex ${
                isArabic
                  ? "justify-end ml-0 mr-auto"
                  : "justify-end mr-0 ml-auto"
              } gap-4`}
            >
              {[
                FaFacebookF,
                FaInstagram,
                FaLinkedinIn,
                FaTwitter,
                FaYoutube,
              ].map((Icon, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center rounded-md"
                  style={{
                    background: i === 2 ? "#3B99CC" : "#363B4766",
                    width: "46px",
                    height: "46px",
                    padding: "14px",
                  }}
                >
                  <Icon className="text-white w-5 h-5" />
                </div>
              ))}
            </div>

            {/* الجزء الأخير */}
            <div className={`${isArabic ? "mr-auto ml-0" : "ml-auto mr-0"}`}>
              <RightPart />
            </div>
          </section>
        </div>

        {/* زر learn more */}
        <div className="flex justify-center mt-32 mb-10">
      <p
        onClick={() => navigate("/signUp")}
        className="font-medium text-[20px] leading-[32px] tracking-[-0.6px] text-[#1D2026] relative inline-block cursor-pointer hover:text-[#3B99CC] transition"
      >
        <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[3px] after:bg-[#1D2026]">
          {t.learnMore}
        </span>
      </p>
    </div>
    {/*              Need help or have a question?  */}
<div className="w-full h-52 bg-[#F4F4F4] flex flex-col items-center mt-20 py-8 space-y-6 rounded-none">
  <h2 className="text-[#333333] font-poppins font-semibold text-[30px] leading-[100%] tracking-[0em] text-center"> {t.needHelp}  </h2>

  <button
    onClick={() => navigate("/contact")}
    className="flex items-center h-[59px] rounded-full overflow-hidden bg-gradient-to-r from-[#3B99CC] to-[#1D2026] text-white font-rubik font-medium text-[17px] leading-[32px] tracking-[-0.6px] shadow-md hover:opacity-90 transition"
  >
    {/* النص */}
    <span className="px-6"> {t.sendRequest}    </span>

    {/* الدائرة بتاعة السهم */}
    <div className="w-[58px] h-[58px] rounded-full flex items-center justify-center bg-gradient-to-b from-[#3B99CC] to-[#243E50]">
      {lang === "ar" ? (
        <ArrowRight size={28} strokeWidth={2.2} color="#fff" className="rotate-180" />
      ) : (
        <ArrowRight size={28} strokeWidth={2.2} color="#fff" />
      )}
    </div>
  </button>
</div>



        <ContactForm />
      </section>
    </div>
  );
};

export default Training;

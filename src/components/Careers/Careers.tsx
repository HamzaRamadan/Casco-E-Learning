import { useEffect, useState } from "react";
import MainNavbar from "../MainNavbar/MainNavbar";
import { useLanguage } from "../../context/LanguageContext";
import { ChevronDown } from "lucide-react";
import CultureSection from "./CultureSection";
import JoinUs from "./JoinUs";
import InsiderView from "./InsiderView";
import WhereNext from "./WhereNext";

const translations = {
  en: {
    CarerTitle: "Careers",
    description:
      "We are always looking for inspirational, driven and expert people to join our team.",
  },
  ar: {
    CarerTitle: "الوظائف",
    description:
      "نحن نبحث دائمًا عن أشخاص ملهمين وذوي خبرة للانضمام إلى فريقنا.",
  },
};

const Careers = () => {
  const [scrolling, setScrolling] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <MainNavbar scrolling={scrolling} bgColor="transparent" />

      <div
        className="relative w-screen -mt-10 h-screen text-white overflow-hidden flex flex-col justify-center items-center text-center"
        style={{
          backgroundImage: `
            linear-gradient(rgba(30, 30, 30, 0.3), rgba(59, 153, 204, 0.3)),
            url("/images/5927257720241637502.jpg")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute z-0 inset-0">
          <img
            src="/images/Our Team.png"
            alt="curve"
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        {/* المحتوى */}
        <div className="relative z-10 px-4">
          <h2
            className="font-semibold"
            style={{
              fontFamily: "'Playfair Display', serif",
              background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "80px",
              lineHeight: "100%",
            }}
          >
            {t.CarerTitle}
          </h2>

          <p
            className="font-poppins font-medium text-center mx-auto mt-8"
            style={{
              background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "20px",
              lineHeight: "30px",
              maxWidth: "570px",
              opacity: 1,
            }}
          >
            {t.description}
          </p>
        </div>
          {/* الأسهم في النص */}
        <div className="absolute z-10 left-1/2 transform -translate-x-1/2 bottom-6 sm:bottom-8">
          <div className="flex flex-col items-center gap-1 text-white">
            <ChevronDown size={20} className="-mb-4 opacity-20" strokeWidth={3} />
            <ChevronDown size={22} className="-mb-4 opacity-60" strokeWidth={3} />
            <ChevronDown size={24} strokeWidth={3} />
          </div>
        </div>
      </div>
      <CultureSection />
      <JoinUs />
      <InsiderView />
      <WhereNext />
    </div>
  );
};

export default Careers;

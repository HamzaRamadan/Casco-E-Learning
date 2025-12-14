import React, { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import MissionVision from "./MissionVision";
import MainNavbar from "../MainNavbar/MainNavbar";
import WhoWeAre from "./WhoWe";
import OurGoals from "./OurGoals";
import OurValues from "./OurValues";
import Footer from "../Footer";

const translations = {
  en: {
    aboutTitle: "About Us",
  },
  ar: {
    aboutTitle: "من نحن",
  },
};

const HeroLanding: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="absolute inset-0 h-screen bg-[#1B2329]">
      {/* Navbar */}
      <MainNavbar scrolling={scrolling} bgColor="#1B2329" />

      {/* Background Images + Overlay */}
      <div className="absolute inset-0 flex w-[95%] mx-auto">
        <div className="flex-1 flex flex-col">
          <div
            className="flex-1 bg-content bg-center"
            style={{
              backgroundImage:
                "url('/images/d4c859af719d8454be68f79e3ae665b8.jpg')",
            }}
          />
          <div
            className="flex-1 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/5927257720241637502.jpg')",
            }}
          />
          <div
            className="flex-1 bg-content bg-center"
            style={{
              backgroundImage:
                "url('/images/cead7d878c8abdc03ad05545c510140b.jpg')",
            }}
          />
        </div>

        <div className="flex-1 flex flex-col">
          <div
            className="flex-1 bg-content bg-center"
            style={{
              backgroundImage: "url('/images/5927257720241637507.jpg')",
            }}
          />
          <div
            className="flex-1 bg-content bg-center"
            style={{
              backgroundImage: "url('/images/5927257720241637505.jpg')",
            }}
          />
        </div>

        <div className="absolute inset-0 bg-[#0000007A] z-10 pointer-events-none" />
      </div>

      {/* الكارت الأزرق - About Us */}
      <section
        className="w-full flex justify-center"
        style={{ marginTop: "85px" }}
      >
        <div
          className="w-11/12 lg:w-3/4 z-30"
          style={{ minHeight: "100vh", width: "45%" }}
        >
          <div
            className="w-full h-full flex justify-center items-center text-center -mt-2 py-16"
            style={{
              background: "linear-gradient(180deg, #1B2329 0%, #3B99CC 100%)",
              borderBottomLeftRadius: "60px",
              borderBottomRightRadius: "60px",
              overflow: "hidden",
              minHeight: "60vh",
            }}
          >
            <div className="w-full h-full flex justify-center items-center">
              <h1
                className="text-4xl lg:text-6xl font-extrabold z-20 relative"
                style={{
                  background:
                    "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontSize: "104px",
                  paddingBottom: "20px",
                }}
              >
                {t.aboutTitle}
              </h1>
            </div>
          </div>
        </div>
      </section>

      <MissionVision />
      <WhoWeAre />
      <OurGoals />
      <OurValues />
      <Footer lang={lang} />
    </div>
  );
};

export default HeroLanding;

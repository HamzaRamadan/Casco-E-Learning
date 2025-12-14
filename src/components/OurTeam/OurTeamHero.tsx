import { useEffect, useState } from "react";
import MainNavbar from "../MainNavbar/MainNavbar";
import TeamGrid from "./TeachTeams/TeamGrid1";
import Trainers from "./Trainers/Trainers";
import Consultants from "./Consultants/Consultants";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
    meetTitle: "Meet Our Team",
    description:
      "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
  },
  ar: {
    meetTitle: "قابل فريقنا",
    description:
      "في iCASCO، نساعد المؤسسات على تحقيق نجاح مستدام من خلال الإرشاد الخبير، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
  },
};
const OurTeamHero = () => {
  const teamMembers = [
    "/images/me.jpeg",
    "/images/me.jpeg",
    "/images/me.jpeg",
    "/images/me.jpeg",
  ];

  const [scrolling, setScrolling] = useState(false);
const { lang } = useLanguage();
  const t = translations[lang];
  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50); 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <MainNavbar scrolling={scrolling} bgColor="#1B2329" />

      <div
        className="relative w-screen h-screen text-white overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1E1E1E 0%, #3B99CC 100%)",
        }}
      >
        {/* Curved light effect image */}
        <div className="absolute z-0">
          <img
            src="/images/Our Team.png"
            alt="curve"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Center content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center px-4">
        
<h2
  className="flex justify-center items-center gap-4 flex-wrap font-semibold"
  style={{
    fontFamily: "'Playfair Display', serif",
    background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontSize: "80px",
    lineHeight: "100%",
  }}
>
  {lang === "en" ? (
    <>
      Meet
      <div className="flex -space-x-4">
        {teamMembers.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Team member ${index + 1}`}
            className="w-14 h-14 rounded-full border-2 border-white"
          />
        ))}
      </div>
      Our Team
    </>
  ) : (
    <>
      قابل
      <div className="flex -space-x-4">
        {teamMembers.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Team member ${index + 1}`}
            className="w-14 h-14 rounded-full border-2 border-white"
          />
        ))}
      </div>
      فريقنا
    </>
  )}
</h2>

          <p
            className="font-poppins font-medium text-center"
            style={{
              background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "20px",
              lineHeight: "30px",
              width: "570px",
              height: "126px",
              marginTop: "30px",
              opacity: 1,
            }}
          >
                    {t.description}

          </p>
        </div>
      </div>
      <TeamGrid />
      <Trainers />
      <Consultants />
    </div>
  );
};

export default OurTeamHero;

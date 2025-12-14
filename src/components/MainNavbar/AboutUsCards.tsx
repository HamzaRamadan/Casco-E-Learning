import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/useLanguage"; 

interface CardData {
  title: {
    en: string;
    ar: string;
  };
  image: string;
  link: string;
}

const cards: CardData[] = [
  {
    title: { en: "About Us", ar: "من نحن" },
    image: "images/cead7d878c8abdc03ad05545c510140b.jpg",
    link: "/about",
  },
  {
    title: { en: "Meet Our Team", ar: "قابل فريقنا" },
    image: "images/7eb025e89eb45d2e7c36178af2c0a4a6.jpg",
    link: "/ourTeam",
  },
  {
    title: { en: "Co-Founder", ar: "المؤسس المشارك" },
    image: "images/cf7a03f0c8434dfdf455c82317830fa7 (1).jpg",
    link: "/coFounder",
  },
];

const AboutUsCards: React.FC = () => {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <div className="fixed flex justify-center h-[55vh] top-0 left-0 w-screen mt-[70px] bg-[#3B99CC] z-50 overflow-auto">
      <div className={`p-8 flex flex-col ${isArabic ? "text-right" : "text-left"}`} dir={isArabic ? "rtl" : "ltr"}>
        {/* العنوان */}
        <h1 className="text-[40px] font-bold leading-[120%] tracking-[0] bg-gradient-to-r from-white to-white bg-clip-text text-transparent mb-5 mt-1">
          {isArabic ? "من نحن" : "About Us"}
        </h1>

        {/* الكروت */}
        <div className="flex gap-6 flex-wrap">
          {cards.map((card, index) => (
            <NavLink
              key={index}
              to={card.link}
              className="relative w-[300px] h-[250px] rounded-lg overflow-hidden group"
            >
              <img
                src={card.image}
                alt={isArabic ? card.title.ar : card.title.en}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bg-[#00000040] bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/70 to-transparent text-white flex justify-between items-center">
                <span className="text-sm font-semibold p-2">
                  {isArabic ? card.title.ar : card.title.en}
                </span>
                <IoIosArrowForward
                  className={`text-[#3B99CC] bg-white rounded-tr-lg rounded-bl-lg p-0.5 w-7 h-7 ${
                    isArabic ? "rotate-180" : ""
                  }`}
                />
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUsCards;

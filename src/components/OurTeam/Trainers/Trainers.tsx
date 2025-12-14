import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../context/useLanguage"; 

const trainersData = [
  {
    name: "Hamza Ramadan",
    description: {
      en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget.",
      ar: "لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسيسنج أليت. فوسيبوس في ليبرو ريسوس سيمبر هابيتانت أركو إيجيت.",
    },
    extraInfo: {
      en: [
        "Specialized in Figma and Adobe XD.",
        "Worked on +20 projects.",
        "Strong focus on user experience.",
      ],
      ar: [
        "متخصص في Figma و Adobe XD.",
        "عمل على أكثر من 20 مشروع.",
        "تركيز قوي على تجربة المستخدم.",
      ],
    },
    image: "/images/hamza.jpeg",
  },
  {
    name: "Ahmed Ali",
    description: {
      en: "Et integer facilisi eget diam. Faucibus in libero risus semper habitant arcu eget.",
      ar: "إت إنتيجر فاسيليسي إيجيت ديام. فوسيبوس في ليبرو ريسوس سيمبر هابيتانت أركو إيجيت.",
    },
    extraInfo: {
      en: [
        "Specialized in Figma and Adobe XD.",
        "Worked on +20 projects.",
        "Strong focus on user experience.",
      ],
      ar: [
        "متخصص في Figma و Adobe XD.",
        "عمل على أكثر من 20 مشروع.",
        "تركيز قوي على تجربة المستخدم.",
      ],
    },
    image: "/images/hamza.jpeg",
  },
  {
    name: "Ahmed Mohamed",
    description: {
      en: "Building responsive web apps using React and TailwindCSS.",
      ar: "بناء تطبيقات ويب متجاوبة باستخدام React و TailwindCSS.",
    },
    extraInfo: {
      en: [
        "Expert in React + TypeScript.",
        "Pixel-perfect implementations.",
        "Experience with animations and transitions.",
      ],
      ar: [
        "خبير في React + TypeScript.",
        "تنفيذ دقيق للتصميمات.",
        "خبرة في الحركات والانتقالات.",
      ],
    },
    image: "/images/hamza.jpeg",
  },
];

export default function Trainers() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const toggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-white py-16 px-4 sm:px-10 lg:px-20">
      {/* Header */}
      <div className={`mb-8 ${isArabic ? "mr-20 text-right" : "ml-20 text-left"}`}>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#333333",
            fontSize: "40px",
            fontWeight: 700,
            lineHeight: "61px",
            letterSpacing: "1%",
          }}
        >
          {isArabic ? "المدربون" : "Trainers"}
        </h2>

        <p className="text-[#333333] text-[18px] leading-[32px] font-normal w-[751px] px-6 py-4 rounded-md">
          {isArabic
            ? "لوريم إيبسوم دولار سيت أميت، كونسيكتيتور أديبيسيسنج أليت. فوسيبوس في ليبرو ريسوس سيمبر هابيتانت أركو إيجيت. إت إنتيجر فاسيليسي إيجيت ديام."
            : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget diam."}
        </p>
      </div>

      {/* Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-[85%] mx-auto ${
          isArabic ? "text-right" : "text-left"
        }`}
      >
        {trainersData.map((member, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-sm rounded-lg overflow-hidden flex flex-col"
            style={{ backgroundColor: "#A1A5B330" }}
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-[300px] object-cover"
            />

            <div className="p-5 flex-1">
              <h3 className="font-semibold text-[#564F4F]">{member.name}</h3>
              <p className="text-sm text-[#333333] mt-1">
                {isArabic ? member.description.ar : member.description.en}
              </p>

              {/* Expandable Section */}
              {expandedIndex === index && (
                <ul
                  className={`mt-4 list-disc text-sm text-gray-600 pl-5 space-y-1 ${
                    isArabic ? "pr-5 list-disc list-inside" : ""
                  }`}
                >
                  {(isArabic ? member.extraInfo.ar : member.extraInfo.en).map(
                    (item, i) => (
                      <li key={i}>{item}</li>
                    )
                  )}
                </ul>
              )}
            </div>

            {/* زرار */}
            <div className="flex justify-center items-center p-4">
              <button
                onClick={() => toggleExpand(index)}
                className="relative w-[200px] h-[45px] rounded-full font-medium text-[17px] leading-[32px] text-black"
                style={{
                  background: "transparent",
                  fontFamily: "Rubik, sans-serif",
                }}
              >
                <span
                  className="absolute inset-0 rounded-full p-[1.5px]"
                  style={{
                    background:
                      "linear-gradient(to right, #000000 0%, #000000 10%, #3B99CC 90%, #3B99CC 100%)",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                ></span>
                {expandedIndex === index
                  ? isArabic
                    ? "إخفاء السيرة"
                    : "Collapse Bio"
                  : isArabic
                  ? "عرض السيرة"
                  : "Expand Bio"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View More */}
      <div className="text-center mt-12 flex flex-col items-center gap-2">
        <button
            onClick={() => {
    navigate("/TrainersDetails");
    window.scrollTo(0, 0); 
  }}
          className="text-[#1D2026] font-rubik font-medium text-[20px] leading-[32px] tracking-[-0.6px]"
        >
          {isArabic ? "عرض المزيد" : "View More"}
        </button>
        <div className="w-[94px] h-[3px] bg-[#1D2026] opacity-100"></div>
      </div>
    </div>
  );
}

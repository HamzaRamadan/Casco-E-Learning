/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import MainNavbar from "../../MainNavbar/MainNavbar";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../../../context/useLanguage"; 

const teamData = [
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

export default function TeamGridDetails() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [scrolling, setScrolling] = useState(false);
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const teamMembers = ["/images/me.jpeg", "/images/me.jpeg", "/images/me.jpeg"];

  const toggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div>
      {/* Navbar */}
      <MainNavbar scrolling={scrolling} bgColor="#1B2329" />

      {/* Hero Section */}
      <div
        className="relative w-screen h-screen text-white overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1E1E1E 0%, #3B99CC 100%)",
        }}
      >
        {/* الخلفية */}
        <div className="absolute z-0">
          <img
            src="/images/Our Team.png"
            alt="curve"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* النص */}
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
              letterSpacing: "0%",
            }}
          >
            {isArabic ? (
              <>
                فريق 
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
                العمل
              </>
            ) : (
              <>
                Tech 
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
                Teams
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
              marginTop: "30px",
              opacity: 1,
            }}
          >
            {isArabic
              ? "في iCASCO، بنساعد المؤسسات تحقق النجاح المستدام من خلال التوجيه الخبير، الأدوات المبتكرة، وتجارب التعلم المؤثرة."
              : "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences."}
          </p>
        </div>
      </div>

      {/* Team Grid Section */}
      <div className="bg-white py-16 px-4 sm:px-10 lg:px-20">
        <div
          className={`mb-8 ${isArabic ? "mr-20 text-right" : "ml-20 text-left"}`}
        >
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
            {isArabic ? "فريق العمل" : "Tech Teams"}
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
          {teamData.map((member, index) => (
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

                {expandedIndex === index && (
                  <ul className="mt-4 list-disc text-sm text-gray-600 pl-5 space-y-1">
                    {(isArabic ? member.extraInfo.ar : member.extraInfo.en).map(
                      (item, i) => (
                        <li key={i}>{item}</li>
                      )
                    )}
                  </ul>
                )}
              </div>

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

        {/* Back Button */}
        <div className="text-center mt-12 flex flex-col items-center gap-2">
          <button
                     onClick={() => {
    navigate("/ourTeam");
    window.scrollTo(0, 0); 
  }}
            className="top-[89px] left-[135px] w-[152px] h-[54px] 
                 bg-[#3B99CC1C] rounded-[10px] 
                 text-[#36546475] font-[Poppins] font-normal text-[20px] 
                 leading-[100%] tracking-[0%] 
                 flex items-center justify-center"
          >
            <ArrowLeft size={16} />
            {isArabic ? "رجوع" : "Back"}
          </button>
        </div>
      </div>
    </div>
  );
}

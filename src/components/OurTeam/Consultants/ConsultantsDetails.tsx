/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../../MainNavbar/MainNavbar";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../../../context/useLanguage"; 

const teamData = (lang: string) => [
  {
    name: lang === "ar" ? "حمزة رمضان" : "Hamza Ramadan",
    title: lang === "ar" ? "قائد الفريق" : "Team Lead",
    description:
      lang === "ar"
        ? "خبير في إدارة المشاريع وتطوير الاستراتيجيات."
        : "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    extraInfo: [
      lang === "ar" ? "متخصص في Figma و Adobe XD." : "Specialized in Figma and Adobe XD.",
      lang === "ar" ? "شارك في أكثر من 20 مشروع." : "Worked on +20 projects.",
      lang === "ar" ? "تركيز قوي على تجربة المستخدم." : "Strong focus on user experience.",
    ],
    image: "/images/hamza.jpeg",
  },
  {
    name: lang === "ar" ? "أحمد علي" : "Ahmed Ali",
    title: lang === "ar" ? "مصمم واجهات" : "UI/UX Designer",
    description:
      lang === "ar"
        ? "خبرة في التصميم الإبداعي وتجربة المستخدم."
        : "Et integer facilisi eget diam. Faucibus in libero risus semper habitant arcu eget.",
    extraInfo: [
      lang === "ar" ? "متخصص في Figma و Adobe XD." : "Specialized in Figma and Adobe XD.",
      lang === "ar" ? "شارك في أكثر من 20 مشروع." : "Worked on +20 projects.",
      lang === "ar" ? "تركيز قوي على تجربة المستخدم." : "Strong focus on user experience.",
    ],
    image: "/images/hamza.jpeg",
  },
  {
    name: lang === "ar" ? "أحمد محمد" : "Ahmed Mohamed",
    title: lang === "ar" ? "مطور واجهات أمامية" : "Frontend Developer",
    description:
      lang === "ar"
        ? "بناء تطبيقات ويب متجاوبة باستخدام React و TailwindCSS."
        : "Building responsive web apps using React and TailwindCSS.",
    extraInfo: [
      lang === "ar" ? "خبير في React + TypeScript." : "Expert in React + TypeScript.",
      lang === "ar" ? "تنفيذ دقيق للتصاميم." : "Pixel-perfect implementations.",
      lang === "ar" ? "خبرة في التحريك والانتقالات." : "Experience with animations and transitions.",
    ],
    image: "/images/hamza.jpeg",
  },
  {
    name: lang === "ar" ? "حمزة رمضان" : "Hamza Ramadan",
    title: lang === "ar" ? "قائد الفريق" : "Team Lead",
    description:
      lang === "ar"
        ? "خبير في إدارة المشاريع وتطوير الاستراتيجيات."
        : "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    extraInfo: [
      lang === "ar" ? "متخصص في Figma و Adobe XD." : "Specialized in Figma and Adobe XD.",
      lang === "ar" ? "شارك في أكثر من 20 مشروع." : "Worked on +20 projects.",
      lang === "ar" ? "تركيز قوي على تجربة المستخدم." : "Strong focus on user experience.",
    ],
    image: "/images/hamza.jpeg",
  },
  {
    name: lang === "ar" ? "أحمد علي" : "Ahmed Ali",
    title: lang === "ar" ? "مصمم واجهات" : "UI/UX Designer",
    description:
      lang === "ar"
        ? "خبرة في التصميم الإبداعي وتجربة المستخدم."
        : "Et integer facilisi eget diam. Faucibus in libero risus semper habitant arcu eget.",
    extraInfo: [
      lang === "ar" ? "متخصص في Figma و Adobe XD." : "Specialized in Figma and Adobe XD.",
      lang === "ar" ? "شارك في أكثر من 20 مشروع." : "Worked on +20 projects.",
      lang === "ar" ? "تركيز قوي على تجربة المستخدم." : "Strong focus on user experience.",
    ],
    image: "/images/hamza.jpeg",
  },
  {
    name: lang === "ar" ? "أحمد محمد" : "Ahmed Mohamed",
    title: lang === "ar" ? "مطور واجهات أمامية" : "Frontend Developer",
    description:
      lang === "ar"
        ? "بناء تطبيقات ويب متجاوبة باستخدام React و TailwindCSS."
        : "Building responsive web apps using React and TailwindCSS.",
    extraInfo: [
      lang === "ar" ? "خبير في React + TypeScript." : "Expert in React + TypeScript.",
      lang === "ar" ? "تنفيذ دقيق للتصاميم." : "Pixel-perfect implementations.",
      lang === "ar" ? "خبرة في التحريك والانتقالات." : "Experience with animations and transitions.",
    ],
    image: "/images/hamza.jpeg",
  },
];

export default function ConsultantsDetails() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const navigate = useNavigate();
  const { lang } = useLanguage(); 

  const toggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const teamMembers = ["/images/hamza.jpeg", "/images/hamza.jpeg", "/images/hamza.jpeg", "/images/hamza.jpeg"];
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-white" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Navbar */}
      <MainNavbar scrolling={scrolling} bgColor="#1B2329" />

      {/* Hero Section */}
      <div
        className="relative w-screen h-[80vh] text-white overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1E1E1E 0%, #3B99CC 100%)",
        }}
      >
        {/* الخلفية */}
        <div className="absolute z-0">
          <img src="/images/Our Team.png" alt="curve" className="w-full h-auto object-contain" />
        </div>

        {/* المحتوى */}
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
            {lang === "ar" ? "فريقنا" : "Our"}{" "}
            <div className="flex -space-x-4">
              {teamMembers.map((src, index) => (
                <img key={index} src={src} alt={`Team member ${index + 1}`} className="w-14 h-14 rounded-full border-2 border-white" />
              ))}
            </div>{" "}
            {lang === "ar" ? "المستشارين" : "Consultants"}
          </h2>

          <p
            className="font-poppins font-medium text-center mt-6"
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
            {lang === "ar"
              ? "في iCASCO، نجمع بين مستشارين موهوبين لتقديم تجارب تعليمية مؤثرة، وأدوات مبتكرة، وإرشاد متخصص يقود إلى النجاح المستدام."
              : "At iCASCO, we bring together talented consultants to deliver impactful learning experiences, innovative tools, and expert guidance that drive sustainable success."}
          </p>
        </div>
      </div>

      {/* Consultants Grid Section */}
      <div className="py-16 px-4 sm:px-10 lg:px-20">
        <div className="mb-8 ml-20">
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#333333",
              fontSize: "40px",
              fontWeight: 700,
              lineHeight: "61px",
            }}
          >
            {lang === "ar" ? "المستشارين" : "Consultants"}
          </h2>

          <p className="text-[#333333] text-[18px] leading-[32px] font-normal w-[751px] px-6 py-4 rounded-md">
            {lang === "ar"
              ? "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسكنغ إيليت. فوكيبوس إن ليبرو ريسوس سامبر هابيتانت أركو إيجيت."
              : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget."}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-[85%] mx-auto">
          {teamData(lang).map((member, index) => (
            <div
              key={index}
              className="border border-gray-200 shadow-sm rounded-lg overflow-hidden flex flex-col"
              style={{ backgroundColor: "#A1A5B330" }}
            >
              <img src={member.image} alt={member.name} className="w-full h-[300px] object-cover" />

              <div className="p-5 flex-1">
                <h3 className="font-semibold text-[#564F4F]">{member.name}</h3>
                <p className="text-sm text-[#333333] mt-1">{member.description}</p>

                {expandedIndex === index && (
                  <ul className="mt-4 list-disc text-sm text-gray-600 pl-5 space-y-1">
                    {member.extraInfo.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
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
                      background: "linear-gradient(to right, #000000 0%, #000000 10%, #3B99CC 90%, #3B99CC 100%)",
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  ></span>
                  {expandedIndex === index
                    ? lang === "ar"
                      ? "إخفاء السيرة"
                      : "Collapse Bio"
                    : lang === "ar"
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
                 flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} />
            {lang === "ar" ? "رجوع" : "Back"}
          </button>
        </div>
      </div>
    </div>
  );
}

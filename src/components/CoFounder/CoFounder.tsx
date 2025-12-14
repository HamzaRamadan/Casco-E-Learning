import { useEffect, useState } from "react";
import React from "react";
import { ArrowLeft } from "lucide-react";
import MainNavbar from "../MainNavbar/MainNavbar";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/useLanguage"; // 👈 هنا نفس الكونتكست

const CoFounder: React.FC = () => {
  const { lang } = useLanguage(); 
  const teamMembers = [
    "/images/me.jpeg",
    "/images/me.jpeg",
    "/images/me.jpeg",
    "/images/me.jpeg",
  ];

  const [scrolling, setScrolling] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Navbar */}
      <MainNavbar scrolling={scrolling} bgColor="#1B2329" />

      {/* Hero Section */}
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
              letterSpacing: "0%",
            }}
          >
            {lang === "ar" ? "الـ" : "Co"}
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
            {lang === "ar" ? "مؤسس" : "Founder"}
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
            {lang === "ar"
              ? "في iCASCO، نساعد المؤسسات على تحقيق نجاح مستدام من خلال الإرشاد المتخصص، والأدوات المبتكرة، والتجارب التعليمية المؤثرة."
              : "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences."}
          </p>
        </div>
      </div>

      {/* Co Founder Section */}
      <div className="bg-white w-full -m-5 mb-10">
        <section className="relative w-full  flex flex-col md:flex-row items-start justify-between px-10 py-10 md:px-20 md:py-16 bg-white ">
          {/* Left Content */}
          <div className="flex-1 md:pr-12">
            {/* Back Button */}
            <button
              onClick={() => navigate("/about")}
              className=" top-[89px] left-[135px] w-[152px] h-[54px] 
                 bg-[#3B99CC1C] rounded-[10px] 
                 text-[#36546475] font-[Poppins] font-normal text-[20px] 
                 leading-[100%] tracking-[0%] 
                 flex items-center justify-center gap-2"
            >
              <ArrowLeft size={16} />
              {lang === "ar" ? "رجوع" : "Back"}
            </button>

            {/* Title */}
            <h2
              className="bg-gradient-to-r from-[#333333] to-[#3B99CC] bg-clip-text text-transparent 
               font-['Playfair_Display'] font-semibold text-[80px] my-5 leading-[100%]"
            >
              {lang === "ar" ? "الـمؤسس" : "Co Founder"}
            </h2>

            {/* Paragraph */}
            <p
              className="text-[#35434A] font-[Poppins] font-medium text-[18px] leading-[120%] tracking-[0] "
              style={{
                width: "450px",
                height: "99px",
                opacity: 1,
              }}
            >
              {lang === "ar"
                ? "في iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال الخبرة والإبداع."
                : "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences."}
            </p>

            {/* Bullet points */}
            <ul className="list-disc list-outside space-y-3 text-[#35434A] pl-6">
              <li className="w-[450px]">
                {lang === "ar"
                  ? "خبرة عملية في بناء استراتيجيات النمو."
                  : "Practical experience in building growth strategies."}
              </li>
              <li className="w-[450px]">
                {lang === "ar"
                  ? "شغف بابتكار حلول تعليمية مؤثرة."
                  : "Passion for creating impactful learning solutions."}
              </li>
              <li className="w-[450px]">
                {lang === "ar"
                  ? "التزام بتحقيق النجاح المستدام."
                  : "Commitment to achieving sustainable success."}
              </li>
            </ul>
          </div>

          {/* Right Content - Image */}
         <div className="relative flex-1 flex justify-center mt-10 md:mt-0">
  {/* Blue background shape */}
  <div
    className={`absolute top-4 ${
      lang === "ar" ? "left-[100px]" : "right-[100px]"
    } w-[55%] h-[105%] rounded-lg z-0`}
    style={{
      background: "linear-gradient(180deg, #3B99CC 0%, #1E4D66 100%)",
    }}
  ></div>

  {/* Person Image */}
  <div className="relative w-[350px] h-[420px] overflow-hidden z-10 shadow-lg">
    <img
      src="/images/hamza.jpeg"
      alt="Co Founder"
      className={`w-full h-full object-cover ${
        lang === "ar" ? "rounded-tr-[70px]" : "rounded-tl-[70px]"
      }`}
    />

    {/* Name Badge */}
    <div
      className="absolute flex items-center justify-center whitespace-nowrap 
        bottom-6 left-1/2 transform -translate-x-1/2 
        bg-white/90 text-[#564F4F] font-medium 
        px-6 py-4 rounded-lg font-inter font-extrabold"
    >
      {lang === "ar" ? "حمزة رمضان" : "Hamza Ramadan"}
    </div>
  </div>
</div>



        </section>
      </div>
    </div>
  );
};

export default CoFounder;




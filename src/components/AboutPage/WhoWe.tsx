/* eslint-disable react-refresh/only-export-components */




import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    title: "Who We Are",
    description:
      `At iCASCO, we help organizations achieve sustainable <br/> success through expert guidance, innovative tools, and <br/> impactful learning experiences.`,
    cards: [
      {
        title: "What we do",
        description:
          "We create tailored solutions that help our clients grow, innovate, and succeed.",
        img: "/images/fd9624ae8ebf666a6661ff666fa06c45.jpg",
      },
      {
        title: "Our culture",
        description:
          "We create tailored solutions that help our clients grow, innovate, and succeed.",
        img: "/images/298a4dd7865add740eb6eab743f7e669.jpg",
      },
      {
        title: "Our approach",
        description:
          "We create tailored solutions that help our clients grow, innovate, and succeed.",
        img: "/images/d4c859af719d8454be68f79e3ae665b8.jpg",
      },
    ],
  },
  ar: {
    title: "من نحن",
    description:
      `في iCASCO، نساعد المؤسسات  <br/> 
       على تحقيق النجاح المستدام من خلال التوجيه المتخصص
       <br/>، والأدوات
        المبتكرة، وتجارب التعلم المؤثرة.`,
    cards: [
      {
        title: "ماذا نفعل",
        description:
          "نقدم حلول مخصصة تساعد عملائنا على النمو والابتكار وتحقيق النجاح.",
        img: "/images/fd9624ae8ebf666a6661ff666fa06c45.jpg",
      },
      {
        title: "ثقافتنا",
        description:
          "نقدم حلول مخصصة تساعد عملائنا على النمو والابتكار وتحقيق النجاح.",
        img: "/images/298a4dd7865add740eb6eab743f7e669.jpg",
      },
      {
        title: "نهجنا",
        description:
          "نقدم حلول مخصصة تساعد عملائنا على النمو والابتكار وتحقيق النجاح.",
        img: "/images/d4c859af719d8454be68f79e3ae665b8.jpg",
      },
    ],
  },
};

export default function WhoWeAre() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section
      className={`py-44 px-6 md:px-12 lg:px-20 ${
        lang === "ar" ? "text-center" : "text-center"
      } bg-white`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/* Title */}
      <h2
        className="font-poppins mx-auto font-semibold text-[50px] leading-[100%] bg-gradient-to-r from-[#14181D] to-[#3B99CC] bg-clip-text text-transparent"
        style={{ width: "371px", height: "90px", opacity: 1 }}
      >
        {t.title}
      </h2>

      <p
  className="font-poppins font-medium text-[22px] leading-[120%] bg-gradient-to-r from-[#14181D] to-[#3B99CC] bg-clip-text text-transparent mx-auto mb-16"
  dangerouslySetInnerHTML={{ __html: t.description }}
/>


      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {t.cards.map((card, idx) => (
    <div
      key={idx}
      className="flex flex-col rounded-2xl  overflow-hidden"
    >
      {idx === 1 ? (
        <>
          <div className="p-9  bg-white  rounded-2xl shadow-lg m-4"
         style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
>
  <h3 className="font-poppins font-semibold text-[30px] leading-[100%] bg-gradient-to-r from-[#14181D] to-[#3B99CC] bg-clip-text text-transparent mb-3">
    {card.title}
  </h3>

  <p
    className={`font-poppins font-medium text-[15px] leading-[120%] ${
      lang === "ar" ? "text-right" : "text-center"
    }`}
    style={{ color: "#A1A5B3" }}
  >
    {card.description}
  </p>
</div>
<div className="relative w-full h-full inset-0 overflow-hidden group rounded-2xl">
  <img
    src={card.img}
    alt={card.title}
    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
  />
</div>


        </>
      ) : (
        <>
    <div className="relative w-full h-full inset-0 overflow-hidden group rounded-2xl">
  <img
    src={card.img}
    alt={card.title}
    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
  />
</div>

      <div className="p-9 bg-white rounded-2xl shadow-lg m-4"
         style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
>
  <h3 className="font-poppins font-semibold text-[30px] leading-[100%] bg-gradient-to-r from-[#14181D] to-[#3B99CC] bg-clip-text text-transparent mb-3">
    {card.title}
  </h3>

  <p
    className={`font-poppins font-medium text-[15px] leading-[120%] ${
      lang === "ar" ? "text-right" : "text-center"
    }`}
    style={{ color: "#A1A5B3" }}
  >
    {card.description}
  </p>
</div>

        </>
      )}
    </div>
  ))}
</div>

    </section>
  );
}

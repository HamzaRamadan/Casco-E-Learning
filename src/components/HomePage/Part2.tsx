/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    title: "Unlock Growth with",
    subtitle: "Training, Consultation & SaaS Solutions",
    description:
      "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
    button: "View More →",
  },
  ar: {
    title: "افتح آفاق النمو مع",
    subtitle: "التدريب، الاستشارات وحلول SaaS",
    description:
      "في iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه المتخصص، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
    button: "← المزيد",
  },
};

const images = [
  "/images/5927257720241637504.jpg",
  "/images/298a4dd7865add740eb6eab743f7e669.jpg",
  "/images/5927257720241637502.jpg",
  "/images/5927257720241637507.jpg",
  "/images/5239074fb9c2b30130e490abf319506a.jpg",
  "/images/5927257720241637503.jpg",
];

export default function MosaicCards() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">

        {/* Card 1 */}

<div className="relative group w-[40%] sm:w-[60%] md:w-full mx-auto overflow-hidden rounded-xl shadow-xl h-52 sm:h-60 md:h-96">
  <img
    src={images[0]}
    alt="card"
    className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
  />
  <div className="absolute inset-0 bg-[#3B99CC99] z-10"></div>
  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40 mix-blend-multiply z-20"></div>

  <div
    className={`absolute top-4 sm:top-6 text-white z-30 ${
      lang === "ar" ? "right-4 sm:right-6 text-right" : "left-4 sm:left-6 text-left"
    }`}
  >
    <div className="text-[10px] sm:text-xs uppercase opacity-80 font-Poppins mb-1 sm:mb-2">
      Wavemaker
    </div>

    <div className="flex items-start gap-4 relative">
      {/* الخط الأبيض العمودي */}
      <span
        className={`absolute top-0 h-[60px] sm:h-[100px] md:h-[120px] w-[3px] bg-white ${
          lang === "ar" ? "-right-4 sm:-right-4" : "-left-4 sm:-left-4"
        }`}
      ></span>

      <h3 className="text-lg sm:text-xl md:text-2xl font-semibold font-Rubik leading-tight max-w-[90%] sm:max-w-xs">
        {t.title} <br /> {t.subtitle}
      </h3>
    </div>

    <p className="mt-2 sm:mt-4 text-xs sm:text-sm opacity-90 font-Poppins max-w-[95%] sm:max-w-[80%]">
      {t.description}
    </p>

    <button className="mt-3 sm:mt-4 text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 bg-white text-black rounded">
      {t.button}
    </button>
  </div>
</div>


        {/* Card 2 */}
       <div className="relative group w-[40%] sm:w-[60%] md:w-full mx-auto overflow-hidden rounded-xl shadow-xl h-52 sm:h-60 md:h-96"
          style={{
            clipPath: lang === "ar" ? "inset(0 0 0 0 round 0 5rem 0 0)" : "inset(0 0 0 0 round 0 0 0 5rem)",
          }}
        >
          <img
            src={images[1]}
            alt="card"
            className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-80 transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className={`absolute top-8 text-white z-10 max-w-md ${lang === "ar" ? "right-6 text-right" : "left-6 text-left"}`}>
            <div className="text-xs uppercase opacity-80 mb-2">Wavemaker</div>
            <h3 className="text-2xl md:text-3xl font-semibold leading-tight">{t.title} {t.subtitle}</h3>
          </div>
        </div>

        {/* Card 3 */}
        
        <div>
           <div className="
  relative          /* العنصر نسبي، عشان العناصر الـ absolute جواه تموضع صح */
  group             /* لتفعيل hover على العناصر الفرعية مثل scale الصور */
  w-[40%]           /* عرض العنصر على الموبايل: 40% من الأب */
  sm:w-[60%]        /* عرض العنصر على التابلت: 60% */
  md:w-full         /* عرض العنصر على اللاب: 100% */
  mx-auto           /* تمركز العنصر أفقياً */
  overflow-hidden   /* إخفاء أي جزء من الصور أو العناصر تتجاوز الكارت */
  rounded-xl        /* زوايا الكارت مدورة XL */
  shadow-xl         /* ظل للكارت */
  h-44              /* ارتفاع على الموبايل: 11rem */
  sm:h-16           /* ارتفاع على التابلت: 4rem */
  md:h-44           /* ارتفاع على اللاب: 11rem */
  -mt-2             /* رفع الكارت فوق على الموبايل */
  my-5              /* margin عمودي 1.25rem على الموبايل والتابلت */
"
          style={{
            clipPath: lang === "ar" ? "inset(0 0 0 0 round 4rem 0 0 0)" : "inset(0 0 0 0 round 0 4rem 0 0)",
          }}
        >
          <img
            src={images[2]}
            alt="card"
            className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-80 transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
          <div className={`absolute top-6 text-white z-10 ${lang === "ar" ? "right-6 text-right" : "left-6 text-left"}`}>
            <div className="text-xs uppercase opacity-80 mb-2">Wavemaker</div>
            <h4 className="font-semibold font-Rubik text-[25px] leading-snug">{t.title} {t.subtitle}</h4>
          </div>
        </div>
        </div>


        {/* Card 4 */}
        <div className="
  flex                 /* عنصر flex container */
  justify-end          /* محاذاة المحتوى لليمين داخل الـ flex */
  w-[40%]              /* عرض العنصر على الموبايل: 40% من الأب */
  sm:w-[60%]           /* عرض العنصر على التابلت: 60% */
  md:w-full            /* عرض العنصر على اللاب: 100% */
  mx-auto              /* تمركز العنصر أفقياً */
  h-52                 /* ارتفاع الموبايل: 13rem */
  sm:h-20              /* ارتفاع التابلت: 5rem */
  md:h-52              /* ارتفاع اللاب: 13rem */
  my-3                 /* margin عمودي: 1.25rem */
  mb-10                /* margin bottom: 2.5rem */
">
          <div
            className={`relative group overflow-hidden rounded-2xl shadow-md -mt-6 md:h-72 w-full bg-black`}
            style={{
              clipPath: lang === "ar" ? "inset(0 0 0 0 round 0 0 6rem 0)" : "inset(0 0 0 0 round 0 0 0 6rem)",
            }}
          >
            <div className="absolute inset-0 bg-[#00000040] z-10"></div>
            <img
              src={images[3]}
              alt="card"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className={`absolute top-6 text-white z-10 ${lang === "ar" ? "right-6 text-right" : "left-6 text-left"}`}>
              <div className="text-xs uppercase opacity-80 mb-2">Wavemaker</div>

              <h4 className="font-semibold font-Rubik text-[25px] leading-snug">{t.title} {t.subtitle}</h4>
            </div>
          </div>
        </div>

        {/* Card 5 */}

<div
  className="
    relative group
    w-[40%] sm:w-[60%] md:w-full
    mx-auto
    overflow-hidden
    rounded-xl shadow-xl
    h-[400px]        
    sm:h-[450px]     
    md:h-[500px]     
    -mt-10            
    sm:mt-5          
    md:-mt-28        
  "

          style={{ clipPath: "inset(0 0 0 0 round 0 0 0 8rem)" }}
        >
          <div className="absolute inset-0 bg-[#0000003D] z-10"></div>
          <img
            src={images[4]}
            alt="card"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <div className={`absolute top-6 text-white z-10 ${lang === "ar" ? "right-6 text-right" : "left-6 text-left"}`}>
            <div className="text-xs uppercase opacity-80 mb-2">Wavemaker</div>
            <h4 className="text-white font-Rubik font-semibold text-[25px] leading-snug">{t.title} <br /> {t.subtitle}</h4>
          </div>
        </div>

        {/* Card 6 */}
        <div
  className="
    relative group
    w-[40%] sm:w-[60%] md:w-full
    mx-auto
    overflow-hidden
    rounded-xl shadow-xl
    h-[400px]        
    sm:h-[450px]     
    md:h-[500px]     
    -mt-2             
    sm:mt-5          
    md:-mt-1        
  "
>
  <div
    className="relative group overflow-hidden rounded-2xl shadow-md w-full
               h-[400px] sm:h-[450px] md:h-[500px] bg-black"
    style={{
      clipPath: lang === "ar" ? "inset(0 0 0 0 round 0 6rem 0 0)" : "inset(0 0 0 0 round 6rem 0 0 0)",
    }}
  >
    <div className="absolute inset-0 bg-[#0000003D] z-10"></div>
    <img
      src={images[5]}
      alt="card"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
    />
    <div className={`absolute top-6 text-white z-10 ${lang === "ar" ? "right-6 text-right" : "left-6 text-left"}`}>
      <div className="text-xs uppercase opacity-80 mb-2">Wavemaker</div>
      <h4 className="text-white font-Rubik font-semibold text-[25px] leading-snug">{t.title} <br /> {t.subtitle}</h4>
    </div>
  </div>
</div>


      </div>
    </div>
  );
}

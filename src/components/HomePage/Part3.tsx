import { type JSX } from "react";
import { PiUsersThreeFill } from "react-icons/pi";
import { useLanguage } from "../../context/LanguageContext";

type Logo = {
  id: string;
  src: string;
  alt: string;
};

const logos: Logo[] = [
  { id: "metablu", src: "/images/logoipsum.png", alt: "Metablu" },
  { id: "buildaa", src: "/images/logoipsum.png", alt: "Buildaa" },
  { id: "hapi", src: "/images/logoipsum.png", alt: "hapi" },
  { id: "logoipsum", src: "/images/logoipsum.png", alt: "Logo Ipsum" },
  { id: "virtuo", src: "/images/logoipsum.png", alt: "virtuo" },
  { id: "metablu2", src: "/images/logoipsum.png", alt: "Metablu" },
  { id: "buildaa2", src: "/images/logoipsum.png", alt: "Buildaa" },
  { id: "hapi2", src: "/images/logoipsum.png", alt: "hapi" },

];



export default function ClientsSection(): JSX.Element {
    const { lang } = useLanguage();

     const texts = {
    en: {
      badge: "CLIENTS",
      title: "We Support Global Clients",
      desc: "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
    },
    ar: {
      badge: "عملاؤنا",
      title: "نحن ندعم عملاء عالميين",
      desc: "في iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه المتخصص، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
    },
  };

  const t = texts[lang as "en" | "ar"];


  return (
    <section
 className="relative isolate overflow-hidden w-[90%] h-[75vh] mx-auto 
  rounded-3xl bg-gradient-to-b from-[#1c1d22cc] via-[#2a2a2fcc] to-[#1a1a1dcc]
  p-8 md:p-16 lg:p-24   mt-20"

>
    {/* فوق على اليمين  */}

<svg
  className="absolute -z-10"
  style={{
    top: "50px",       // 👈 فوق
    right: "180px",     // 👈 على اليمين
    position: "absolute",
    transform: "rotate(-50deg)",
    opacity: 1,
  }}
  width="68.57"
  height="85.85"
  viewBox="0 0 68.57 85.85"
  xmlns="http://www.w3.org/2000/svg"
>
  <ellipse
    cx="34.28"
    cy="42.92"
    rx="24.28"
    ry="32.92"
    fill="none"
    stroke="#3B99CC38"
    strokeWidth="10"
    strokeDasharray="100 500"
    strokeLinecap="round"
  />
</svg>
<svg
  className="absolute -z-10"
  style={{
    top: "30px",       // 👈 فوق
    right: "170px",     // 👈 على اليمين
    position: "absolute",
    transform: "rotate(-240deg)",
    opacity: 1,
  }}
  width="68.57"
  height="85.85"
  viewBox="0 0 68.57 85.85"
  xmlns="http://www.w3.org/2000/svg"
>
  <ellipse
    cx="34.28"
    cy="42.92"
    rx="24.28"
    ry="32.92"
    fill="none"
    stroke="#3B99CC38"
    strokeWidth="10"
    strokeDasharray="100 500"
    strokeLinecap="round"
  />
</svg>
{/* تحت على الشمال */}
<svg
  className="absolute -z-10"
  style={{
    top: "200px",       // 👈 فوق
    left: "300px",     // 👈 على اليمين
    position: "absolute",
    transform: "rotate(-90deg)",
    opacity: 1,
  }}
  width="68.57"
  height="85.85"
  viewBox="0 0 68.57 85.85"
  xmlns="http://www.w3.org/2000/svg"
>
  <ellipse
    cx="34.28"
    cy="42.92"
    rx="24.28"
    ry="32.92"
    fill="none"
    stroke="#3B99CC38"
    strokeWidth="10"
    strokeDasharray="100 500"
    strokeLinecap="round"
  />
</svg>
<svg
  className="absolute -z-10"
  style={{
    top: "177px",       // 👈 فوق
    left: "305px",     // 👈 على اليمين
    position: "absolute",
    transform: "rotate(-270deg)",
    opacity: 1,
  }}
  width="68.57"
  height="85.85"
  viewBox="0 0 68.57 85.85"
  xmlns="http://www.w3.org/2000/svg"
>
  <ellipse
    cx="34.28"
    cy="42.92"
    rx="24.28"
    ry="32.92"
    fill="none"
    stroke="#3B99CC38"
    strokeWidth="10"
    strokeDasharray="100 500"
    strokeLinecap="round"
  />
</svg>

  {/* 🎨 الخلفية البيضاوية */}
  <svg
    className="absolute inset-0 -z-10 w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    {/* بيضاوي  فوق شمال */}
    <svg
  className="absolute inset-0 -z-10 w-full h-full"
  xmlns="http://www.w3.org/2000/svg"
  preserveAspectRatio="none"
>
  {/* ✅ ellipse الأول */}
  <ellipse
    cx="2%"
    cy="10%"
    rx="220"
    ry="150"
    fill="url(#gradDark)"
    opacity="0.35"
  />

  {/* ✅ ellipse التاني */}
  <ellipse
    cx="10%"
    cy="10%"
    rx="250"
    ry="200"
    fill="url(#gradDark)"
    opacity="0.25"
  />

  <defs>
    {/* gradient باللي إنت عايزه */}
    <linearGradient id="gradDark" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="60%" stopColor="#333333" />
      <stop offset="100%" stopColor="#20232A" />
    </linearGradient>
  </defs>
</svg>

    <svg
  className="absolute inset-0 -z-10 w-full h-full"
  xmlns="http://www.w3.org/2000/svg"
  preserveAspectRatio="none"
>
  {/* ellipse مع gradient + shadow */}
  <ellipse
    cx="70%"
    cy="0%"
    rx="130"
    ry="100"
    fill="url(#gradDarkBlue)"
    opacity="0.25"
    filter="url(#shadowLight)"
  />

  <defs>
    {/* gradient المطلوب */}
    <linearGradient id="gradDarkBlue" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#333333" />
      <stop offset="100%" stopColor="#20232A" />
    </linearGradient>

  <filter id="shadowLight" x="-50%" y="-50%" width="200%" height="200%">
    <feDropShadow
      dx="10" dy="50" stdDeviation="12"
      floodColor="#716c6cff" 
      floodOpacity="0.5"
    />
  </filter>
  </defs>
</svg>

     <svg
  className="absolute inset-0 -z-10 w-full h-full"
  xmlns="http://www.w3.org/2000/svg"
  preserveAspectRatio="none"
>
  {/* ✅ ellipse الأول */}
  <ellipse
    cx="85%"
    cy="76%"
    rx="300"
    ry="200"
    fill="url(#gradDarkBlue)"
    opacity="0.35"
    filter="url(#shadowLight)"
  />

  {/* ✅ ellipse التاني */}
  <ellipse
    cx="85%"
    cy="70%"
    rx="150"
    ry="100"
    fill="url(#gradDarkBlue)"
    opacity="0.25"
    // filter="url(#shadowLight)"
  />

   <defs>
    {/* gradient المطلوب */}
    <linearGradient id="gradDarkBlue" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#333333" />
      <stop offset="100%" stopColor="#20232A" />
    </linearGradient>

  <filter id="shadowLight" x="-50%" y="-50%" width="200%" height="200%">
    <feDropShadow
      dx="10" dy="50" stdDeviation="12"
      floodColor="#716c6cff" 
      floodOpacity="0.5"
    />
  </filter>
  </defs>
</svg>





    {/* بيضاوي سماوي تحت شمال */}
    <ellipse
      cx="14%"
      cy="95%"
      rx="220"
      ry="120"
    fill="url(#gradDarkBlue)"
      opacity="0.25"
      
    />
  </svg>

  {/* 🔥 محتوى السيكشن نفسه هنا */}
  <div className="mx-auto max-w-4xl text-center">
    <div className="flex justify-center mb-1">
    <div
  className="flex items-center justify-center gap-2 mx-auto text-sm font-semibold text-white/80 shadow-sm -mt-5 mb-5"
  style={{
    background: "#FFFFFF69",
    width: "213px",
    height: "50px",
    borderRadius: "50px",
    opacity: 1,
  }}
>
  <PiUsersThreeFill size={20} className="text-white" />
  <span>{t.badge}</span>
</div>

    </div>

    <h2 className="mx-auto max-w-3xl text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight drop-shadow-sm">
       {t.title} 
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-sm md:text-base text-white/70">
     {t.desc}
    </p>
  </div>

      {/* logos strips */}
      <div className="mt-10 flex flex-col gap-6">
        {/* top compact inline logos */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex items-center justify-between gap-4 overflow-hidden py-4 md:py-6">
            {logos.slice(0, 6).map((logo) => (
             <div
  key={logo.id}
  className="flex-shrink-0 w-32 md:w-40 lg:w-48 flex items-center gap-3"
>
  {/* صورة اللوجو */}
  <div className="flex items-center justify-center rounded-md bg-white/6 p-3 shadow-inner">
    <img
      src={logo.src}
      alt={logo.alt}
      className="h-8 md:h-10 object-contain"
    />
  </div>

  {/* النص جنبها */}
  <div className="text-sm font-medium text-white/90 truncate">
    {logo.alt}
  </div>
</div>

            ))}
          </div>
        </div>

        {/* bottom card-like logo chips */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {logos.map((logo) => (
              <div key={`chip-${logo.id}`} className="rounded-lg bg-[#FFFFFF99] p-3 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md flex items-center justify-center">
                <div className="w-full flex items-center gap-2">
                  <div className="flex-shrink-0 h-9 w-9 rounded-md bg-white/10 flex items-center justify-center">
                    <img src={logo.src} alt={logo.alt} className="h-6 w-6 object-contain" />
                  </div>
                  <div className="hidden md:block text-sm font-medium text-white/90 truncate">{logo.alt}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

     
    </section>
  );
}

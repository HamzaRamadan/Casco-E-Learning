import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
    title: "Join us",
    description:
      "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
    button: "READ MORE & APPLY",
  },
  ar: {
    title: "انضم إلينا",
    description:
      "في iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه الخبير، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
    button: "اقرأ المزيد وقدّم الآن",
  },
};

const JoinUs = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section className="relative w-screen h-[100vh] flex items-center justify-center overflow-hidden mt-3">
      {/* ✅  الصور الخلفية */}
      <div className="absolute inset-0 flex w-full">
        {/*  العمود الشمال  */}
        <div className="flex flex-col w-[75%]">
          {/*  فوق: 3 صور   */}
          <div className="flex flex-1">
            <div
              className="flex-1 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/d4c859af719d8454be68f79e3ae665b8.jpg')",
              }}
            />
            <div
              className="flex-1 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/5239074fb9c2b30130e490abf319506a.jpg')",
              }}
            />
            <div
              className="flex-1 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/iCASCOSAAS.jpg')",
              }}
            />
          </div>

          {/*  النص: صورتين   */}
          <div className="flex flex-1">
            <div
              className="flex-[2] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/5927257720241637502.jpg')",
              }}
            />
            <div
              className="flex-[1] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/5927257720241637504.jpg')",
              }}
            />
          </div>

          {/*  تحت: 3 صور   */}
          <div className="flex flex-1">
            <div
              className="flex-1 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/cead7d878c8abdc03ad05545c510140b.jpg')",
              }}
            />
            <div
              className="flex-1 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/cf7a03f0c8434dfdf455c82317830fa7 (1).jpg')",
              }}
            />
            <div
              className="flex-1 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/5927257720241637503.jpg')",
              }}
            />
          </div>
        </div>

        {/*  العمود اليمين  */}
        <div className="flex flex-col w-[25%]">
          <div
            className="flex-1 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/5927257720241637507.jpg')",
            }}
          />
          <div
            className="flex-1 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/5927257720241637505.jpg')",
            }}
          />
        </div>

        <div className="absolute inset-0 bg-[#0000007A] z-10 pointer-events-none" />
      </div>

      <div className="absolute inset-0 bg-[#FFFFFFCF]"></div>
      {/* ✅ المحتوى */}
      <div className="relative z-10 text-center max-w-2xl px-6">
        <h2 className="text-5xl font-bold text-[#3B99CC] mb-6">{t.title}</h2>
        <p className="text-[#333333] w-[500px] text-lg leading-relaxed mb-8">
          {t.description}
        </p>
        <button className="bg-[#3B99CC]  text-white font-semibold px-10 py-4 rounded-md transition-all">
          {t.button}
        </button>
      </div>
    </section>
  );
};

export default JoinUs;

/* eslint-disable react-refresh/only-export-components */
import { useLanguage } from "../../context/LanguageContext";
import { FaPlay } from "react-icons/fa";
export const translations = {
  en: {
      titleVideo: "Casco Platform Introduction Video",
      desc: "Watch our Intact Platform introduction video and discover how our ERP software solution optimizes processes and reduces time and effort.",
      Upcoming :"Upcoming Webinars",
    // Card 1
    card1Title: "Meet the Casco Platform Webinar Series",
    card1P1:
      'Meet the Intact Platform is a monthly webinar series, designed for you to get to know our audit and certification solution. Discover our on demand and upcoming MtIP webinars!',
        card1Btn: "VIEW WEBINARS",

    // Card 2
    card2Title: "Register for Our Upcoming Webinars",
    card2P1: "Do you want to learn more about our Products, Features, and Solutions? View our upcoming live webinars with internal and external experts in the TIC Industry. Don’t miss the chance to be a part of it. Register now!",
    card2Btn: "VIEW WEBINARS",
    titleWebinars: "Looking for More Webinars?",
    descWebinars:"If you want to learn how Intact makes audit and certification processes more efficient and simplified, we have a variety of resources to support you. From on-demand webinars to whitepapers and factsheets, you’ll find everything you need to stay informed. Click the button below to visit our resource page and explore these materials.",
    RESOURCESBTN:"RESOURCES"
    
},
ar: {
    titleVideo: "فيديو تعريفي بمنصة كاسكو",
    desc: "شاهد فيديو تعريفي بمنصة Intact واكتشف كيف يعمل حل برنامج ERP الخاص بنا على تحسين العمليات وتقليل الوقت والجهد.",
    Upcoming :"الندوات عبر الإنترنت القادمة",
    // Card 1
    card1Title: "ندوات Intact Spark عبر الإنترنت",
    card1P1:'منصة "تعرّف على منصة Intact" هي سلسلة ندوات شهرية عبر الإنترنت، مصممة لتتعرف على حلول التدقيق والشهادات التي نقدمها. اكتشف ندواتنا الإلكترونية عند الطلب وندوات MtIP القادمة!',
    card1Btn: "عرض الندوات عبر الإنترنت",
    
    // Card 2
    card2Title: "سجل لحضور ندواتنا عبر الإنترنت القادمة",
    card2P1: 'هل ترغب بمعرفة المزيد عن منتجاتنا وميزاتنا وحلولنا؟ شاهد ندواتنا الإلكترونية المباشرة القادمة مع خبراء داخليين وخارجيين في قطاع تكنولوجيا المعلومات والاتصالات. لا تفوت فرصة المشاركة. سجل الآن!',
    card2Btn: "عرض الندوات عبر الإنترنت",
    
    titleWebinars: 'هل تبحث عن المزيد من الندوات عبر الإنترنت؟',
    descWebinars:'إذا كنت ترغب في معرفة كيف تُسهّل Intact عمليات التدقيق والاعتماد بكفاءة وفعالية، فلدينا مجموعة متنوعة من الموارد لدعمك. من الندوات الإلكترونية عند الطلب إلى الأوراق البيضاء والنشرات الإرشادية، ستجد كل ما تحتاجه للبقاء على اطلاع دائم. انقر على الزر أدناه لزيارة صفحة الموارد لدينا واستكشاف هذه المواد',
    RESOURCESBTN:"موارد",
},
};
const Video = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";
  return (
    <div>
        {/* TitleVideo */}
      <div className="my-20 px-4 " dir={isArabic ? "rtl" : "ltr"}>
        <h2
          className={`text-[#333333] font-poppins font-semibold text-[25px] leading-[61px] tracking-[0.01em] text-center ${
            lang === "ar" ? "font-arabic" : ""
          }`}
        >
          {t.titleVideo}
        </h2>

        <p
          className={`text-[#333333] font-lato font-normal text-[18px] leading-[30px] tracking-[0em] text-center w-[800px] max-w-full mx-auto opacity-100 ${
            lang === "ar" ? "font-arabic" : ""
          }`}
        >
          {t.desc}
        </p>
      </div>
      {/* Video Section */}
      <div className="relative flex justify-center items-center my-16">
        <img
          src="/images/vidICasco.jpg"
          alt="iCASCO Video"
          className="w-[80%] h-[80vh] object-cover"
        />
        <div
          className="absolute rounded-full bg-white p-6 flex items-center justify-center"
          style={{
            width: "80px",
            height: "80px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <FaPlay className="text-[#3B99CC] w-7 h-7" />
        </div>
      </div>
      {/* Upcoming Webinars */}
      <div className="">
            <h2
          className={`text-[#333333] font-poppins font-semibold text-[25px] leading-[61px] tracking-[0.01em] text-center ${
            lang === "ar" ? "font-arabic" : ""
          }`}
        >
          {t.Upcoming}
        </h2>
      </div>

    {/* Cards */}

      {/* Card 1 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>

            {/* Right Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4 w-[300px]">
                {t.card1Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card1P1}</p>

              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
                {t.card1Btn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Card 2 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4 w-[300px]">
                {t.card2Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card2P1}</p>


              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
                {t.card2Btn}
              </button>
            </div>

            {/* Right Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

 {/* Looking for More Webinars? */}
     <div className="my-20 px-4 flex justify-center">
  <div className={`${lang === "ar" ? "text-right" : "text-left"} max-w-[800px] w-full`}>
    <h2
      className={`text-[#333333] font-poppins font-semibold text-[25px] leading-[61px] tracking-[0.01em] ${
        lang === "ar" ? "font-arabic" : ""
      }`}
    >
      {t.titleWebinars}
    </h2>

    <p
      className={`text-[#333333] font-lato font-normal text-[18px] leading-[30px] tracking-[0em] opacity-100 ${
        lang === "ar" ? "font-arabic" : ""
      } mt-4 mb-6`}
    >
      {t.descWebinars}
    </p>

    <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
      {t.RESOURCESBTN}
    </button>
  </div>
</div>
 {/* Card 2 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4 w-[300px]">
                {t.card2Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card2P1}</p>


              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
                {t.card2Btn}
              </button>
            </div>

            {/* Right Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
       {/* Card 2 */}
      <section
        dir={isArabic ? "rtl" : "ltr"}
        className="w-full bg-white py-16 px-6 flex justify-center"
      >
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Text */}
            <div className={`${isArabic ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl font-semibold text-[#333333] mb-4 w-[300px]">
                {t.card2Title}
              </h3>

              <p className="text-[#333333] leading-relaxed mb-4">{t.card2P1}</p>


              <button className="bg-[#3B99CC] text-white text-sm font-medium px-6 py-3 rounded-sm hover:bg-[#2f87b6] transition-all duration-300">
                {t.card2Btn}
              </button>
            </div>

            {/* Right Image */}
            <div
              className={`flex justify-center ${
                isArabic ? "md:justify-end" : "md:justify-start"
              }`}
            >
              <div className="border-8 border-[#3B99CC96] rounded-md overflow-hidden">
                <img
                  src="/images/5927257720241637502.jpg"
                  alt="Puzzle hands"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Video;

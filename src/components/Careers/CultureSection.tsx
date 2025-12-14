import { useLanguage } from "../../context/LanguageContext";

    const translations = {
      en: {
        CultureTitle: "Culture",
        description1:`Meet the Intact Platform is a monthly webinar series, designed for you
          to get to know our audit and certification solution. Discover our on
          demand and upcoming MtIP webinars!`,
          ProfessionalTitle:`Professional development`,
          desc1:`  We only recruit the best people; those who we believe will fit with our supportive and collaborative approach, 
          and who will be able to constructively challenge our clients whilst working alongside them to get the job done.`,
          desc2:` Once someone joins us, we believe it is essential to provide an environment in which they can continually develop 
      and expand their capabilities. Throughout your career with Argon & Co, our career development model will offer you the opportunity to : `,
      items: [
      "Broaden your skills across a number of different business disciplines",
      "Develop deeper technical skills in your specialist areas",
      "Work in and learn about different industries",
      "Work with highly professional teams, consulting to all levels of the client",
    ],
        },
        ar: {
            CultureTitle: "ثقافة",
            description1:`منصة "تعرّف على منصة Intact" هي سلسلة ندوات شهرية عبر الإنترنت، مصممة خصيصًا لكم للتعرف على حلول التدقيق والاعتماد لدينا. اكتشفوا ندواتنا الإلكترونية عند الطلب وندوات MtIP القادمة!`,
            ProfessionalTitle:`التطوير المهني`,
            desc1:`نحن نقوم بتوظيف أفضل الأشخاص فقط؛ أولئك الذين نعتقد أنهم يتناسبون مع نهجنا الداعم والتعاوني، والذين سيكونون قادرين على تحدي عملائنا بشكل بناء أثناء العمل جنبًا إلى جنب معهم لإنجاز المهمة.`,
            desc2:`بمجرد انضمام أي شخص إلينا، نؤمن بأهمية توفير بيئة تُمكّنه من التطور المستمر وتوسيع قدراته.   طوال مسيرتك المهنية مع شركة أرجون وشركاه، سيوفر لك نموذج التطوير المهني لدينا الفرصة لـ: `,
items: [
      "توسيع مهاراتك في عدد من المجالات التجارية المختلفة",
      "تطوير مهاراتك التقنية المتعمقة في مجالاتك المتخصصة",
      "العمل في صناعات مختلفة والتعلم عنها",
      "العمل مع فرق احترافية للغاية، وتقديم الاستشارات على جميع مستويات العميل",
    ],
        },
    };
    
    const CultureSection = () => {
      const { lang } = useLanguage();
      const t = translations[lang];
    
  return (
    <>
    <section className="w-full flex flex-col mt-5 md:flex-row h-auto md:h-[600px]">
      {/* Left Image Section */}
      <div className="w-full md:w-1/2 h-[300px] md:h-full">
        <img
          src="/images/9838f08e9bc16d64d3bdca0a3dea0e5f.jpg"
          alt="Team meeting"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Section */}
      <div className="w-full md:w-1/2 bg-[#3B99CC] text-white flex flex-col justify-center px-6 md:px-16 py-10 space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold">{t.CultureTitle}</h2>

        <p className="text-base md:text-lg leading-relaxed">{t.description1}</p>
        <p className="text-base md:text-lg leading-relaxed">{t.description1}</p>
        <p className="text-base md:text-lg leading-relaxed">{t.description1}</p>
      </div>
    </section>
    <section className="w-full flex flex-col mt-5 md:flex-row h-auto md:h-[600px]">
      {/* Left Image Section */}
      <div className="w-full md:w-1/2 bg-[#3B99CC] text-white flex flex-col justify-center px-6 md:px-16 py-10 space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold">{t.ProfessionalTitle}</h2>

        <p className="text-base md:text-lg leading-relaxed">{t.desc1}</p>
        <p className="text-base md:text-lg leading-relaxed">{t.desc2}</p>
         <ul className="list-disc ml-6 space-y-2">
        {t.items.map((item, index) => (
          <li
            key={index}>
            {item}
          </li>
        ))}
      </ul>
      </div>

      {/* Right Text Section */}
       <div className="w-full md:w-1/2 h-[300px] md:h-full">
        <img
          src="/images/9838f08e9bc16d64d3bdca0a3dea0e5f.jpg"
          alt="Team meeting"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
    </>
  );
};

export default CultureSection;

import { useLanguage } from "../../context/LanguageContext";

const RightPart = () => {
  const { lang } = useLanguage(); 
  const isArabic = lang === "ar";

  const translations = {
    en: {
      cards: [
        {
          title: "Zosi Learning Courses",
          img: "/images/298a4dd7865add740eb6eab743f7e669.jpg",
          list: [
            "CASCO, through Zosi Learning, provides expert online training in food safety, quality management, and leadership. Our flexible programs are designed to help professionals reduce risk, improve efficiency, and remain audit-ready at all times.",
            "Our course portfolio includes:",
          ],
          subList: [
            "HACCP Certification",
            "SQF Training & Exams",
            "PCQI 2.0 Training",
            "Better Process Control",
            "Internal Auditing",
            "Leadership & Team Development",
          ],
          note: "Note: Discounts or promotional codes may vary...",
          button: "Visit Zosi Learning",
        },
        {
          title: "Professional Training Programs",
          img: "",
          list: [
            "CASCO offers various professional training programs for organizations and individuals, helping them improve performance and achieve compliance goals.",
            "Available programs include:",
          ],
          subList: [
            "ISO Standards Awareness",
            "Food Safety Fundamentals",
            "Leadership & Communication Skills",
            "Continuous Improvement Strategies",
          ],
          note: "Note: Program content may be customized based on client needs.",
          button: "Explore Training Options",
        },
        {
          title: "Continuing Education & Development",
          img: "/images/298a4dd7865add740eb6eab743f7e669.jpg",
          list: [
            "CASCO provides continuing education programs for engineers, managers, and professionals who aim to maintain and enhance their skills and certifications.",
            "Topics covered include:",
          ],
          subList: [
            "Risk Management",
            "Technical Standards & Regulations",
            "Product Quality Control",
            "Safety and Compliance Management",
          ],
          note: "Note: Courses are delivered by industry experts at CASCO centers or online.",
          button: "Learn More",
        },
      ],
    },
    ar: {
      cards: [
        {
          title: "دورات Zosi التعليمية",
          img: "/images/298a4dd7865add740eb6eab743f7e669.jpg",
          list: [
            "تقدم شركة CASCO من خلال منصة Zosi Learning تدريبًا احترافيًا عبر الإنترنت في مجالات سلامة الغذاء، وإدارة الجودة، والقيادة. تم تصميم برامجنا المرنة لمساعدة المتخصصين على تقليل المخاطر وتحسين الكفاءة والبقاء على استعداد دائم للتدقيق.",
            "تشمل قائمة الدورات التدريبية لدينا:",
          ],
          subList: [
            "شهادة HACCP",
            "تدريب وامتحانات SQF",
            "تدريب PCQI 2.0",
            "التحكم الأفضل في العمليات",
            "التدقيق الداخلي",
            "القيادة وتطوير الفريق",
          ],
          note: "ملاحظة: قد تختلف الخصومات أو الرموز الترويجية.",
          button: "زيارة Zosi Learning",
        },
        {
          title: "البرامج التدريبية المهنية",
          img: "",
          list: [
            "تقدم CASCO برامج تدريبية مهنية متنوعة للمنظمات والأفراد، تساعدهم على تحسين الأداء وتحقيق أهداف الامتثال.",
            "تشمل البرامج المتاحة:",
          ],
          subList: [
            "التوعية بمعايير ISO",
            "أساسيات سلامة الغذاء",
            "مهارات القيادة والتواصل",
            "استراتيجيات التحسين المستمر",
          ],
          note: "ملاحظة: يمكن تخصيص محتوى البرنامج وفقًا لاحتياجات العميل.",
          button: "استكشاف البرامج التدريبية",
        },
        {
          title: "التعليم المستمر والتطوير المهني",
          img: "/images/298a4dd7865add740eb6eab743f7e669.jpg",
          list: [
            "توفر CASCO برامج تعليم مستمر للمهندسين والمديرين والمتخصصين الراغبين في الحفاظ على مهاراتهم وشهاداتهم وتطويرها.",
            "تشمل الموضوعات التي يتم تناولها:",
          ],
          subList: [
            "إدارة المخاطر",
            "المعايير واللوائح الفنية",
            "مراقبة جودة المنتج",
            "إدارة السلامة والامتثال",
          ],
          note: "ملاحظة: يتم تقديم الدورات بواسطة خبراء الصناعة في مراكز CASCO أو عبر الإنترنت.",
          button: "معرفة المزيد",
        },
      ],
    },
  };

  const t = translations[lang as "en" | "ar"];

  return (
    <div
      className={`flex flex-col w-full space-y-8 ${
        isArabic ? "items-end text-right" : "items-end text-left"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {t.cards.map((card, index) => (
        <div
          key={index}
          className={`flex flex-col w-[80%] ${
            index !== 1 ? "mt-12" : ""
          } bg-[#F4F4F4] rounded-lg shadow`}
        >
          {/* الصورة لو موجودة */}
          {card.img && (
            <div
              className="w-full h-56 bg-cover bg-center rounded-t-lg"
              style={{
                backgroundImage: `url("${card.img}")`,
              }}
            />
          )}

          {/* النصوص */}
          <div className="p-6 text-gray-800">
            <h2 className="text-[#564F4F] font-inter font-bold text-[20px]">
              {card.title}
            </h2>

            <ul
              className={`list-disc ${
                isArabic ? "pr-6" : "pl-6"
              } text-[#333333] font-lato text-[16px] leading-[25px] space-y-4`}
            >
              <li>{card.list[0]}</li>
              <li>
                {card.list[1]}
                <ul
                  className={`list-disc ${
                    isArabic ? "pr-6" : "pl-6"
                  } mt-2 space-y-2`}
                >
                  {card.subList.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </li>
              <li>
                <span className="font-semibold">{card.note}</span>
              </li>
            </ul>

            {/* الزرار */}
            <div className="flex justify-center mt-6">
              <button
                className="relative w-[300px] h-[45px] rounded-full font-medium text-[17px] leading-[32px] text-black"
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
                {card.button}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RightPart;

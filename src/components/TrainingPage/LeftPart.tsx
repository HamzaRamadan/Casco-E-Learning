


import { useLanguage } from "../../context/LanguageContext";
import DecorativeEllipse from "../AboutPage/EllipsSVG";

const Management: React.FC = () => {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const translations = {
    en: {
      title: "Management Systems Consulting Disclaimer",
      desc: `CASCO does not provide consulting services related to management systems certification. Any consultation services offered by CASCO are completely separate and independent from our certification activities.`,
      btn1: "In-Person Training Courses",
      btn2: "Online Learning",
      sections: [
        {
          title: "1. Frontline Worker Training",
          desc: `CASCO provides tailored training solutions for frontline workers in processing, manufacturing, packaging, and distribution. Our goal is to enhance safety, quality, and productivity through practical, easy-to-apply learning programs. Key features include:`,
          list: [
            "Award-winning training modules in safety, food safety, HR, and more.",
            "Customized course content and authoring tools.",
            "On-the-job validation, observations, and coaching.",
            "Mobile app for training delivery and performance tracking.",
            "Digital documentation and reporting for audits.",
          ],
        },
        {
          title: "2. Professional eLearning (Zosi Learning)",
          desc: `CASCO’s eLearning platform supports professional growth with flexible, online courses designed for food safety and quality assurance professionals. Our programs help organizations reduce risk, improve efficiency, and stay audit-ready. Popular courses include:`,
          list: [
            "HACCP Certification",
            "SQF Training & Exams",
            "PCQI Training",
            "Internal Auditing",
            "Leadership & Team Development",
            "Better Process Control",
          ],
        },
        {
          title: "3. Asset Integrity & Continuing Education",
          desc: `As part of our commitment to excellence, CASCO offers accredited continuing education programs to support engineers and technical professionals in maintaining their licenses and certifications. Course topics include:`,
          list: [
            "Custom Panels for Hazardous Locations",
            "Recognized Components & Safety Certification Impact",
            "Printed Circuit Board Safety & Spacing",
            "Electromagnetic Compatibility",
            "EV Charging Safety (EU vs. North America)",
            "Medical Devices Standards",
          ],
          footer: `All courses are led by experienced industry instructors and can be delivered at CASCO training centers or directly at your facilities.`,
        },
      ],
    },
    ar: {
      title: "استشارات نظم الإدارة",
      desc: `شركة CASCO لا تقدم خدمات استشارية تتعلق بشهادات نظم الإدارة. أي خدمات استشارية تقدمها الشركة تكون مستقلة تمامًا ومنفصلة عن أنشطة الاعتماد الخاصة بها.`,
      btn1: "الدورات التدريبية الحضورية",
      btn2: "التعلّم عبر الإنترنت",
      sections: [
        {
          title: "١. تدريب العاملين في الخطوط الأمامية",
          desc: `توفر CASCO حلول تدريب مصممة خصيصًا للعاملين في مجالات التصنيع والمعالجة والتغليف والتوزيع. هدفنا هو تعزيز السلامة والجودة والإنتاجية من خلال برامج تعليمية عملية وسهلة التطبيق. تشمل الميزات الرئيسية:`,
          list: [
            "وحدات تدريبية حائزة على جوائز في السلامة وسلامة الغذاء والموارد البشرية وغيرها.",
            "محتوى تدريبي مخصص وأدوات لتأليف الدورات.",
            "تحقق ميداني وملاحظات وتدريب أثناء العمل.",
            "تطبيق جوال لتقديم التدريب وتتبع الأداء.",
            "توثيق رقمي وتقارير جاهزة للمراجعات.",
          ],
        },
        {
          title: "٢. التعليم الإلكتروني المهني (Zosi Learning)",
          desc: `تدعم منصة التعليم الإلكتروني من CASCO النمو المهني من خلال دورات مرنة عبر الإنترنت مصممة للمتخصصين في سلامة وجودة الأغذية. تساعد برامجنا المؤسسات على تقليل المخاطر وتحسين الكفاءة والاستعداد للمراجعات. وتشمل الدورات الشائعة:`,
          list: [
            "شهادة HACCP",
            "تدريب واختبارات SQF",
            "تدريب PCQI",
            "التدقيق الداخلي",
            "القيادة وتطوير الفريق",
            "التحكم الأفضل في العمليات",
          ],
        },
        {
          title: "٣. سلامة الأصول والتعليم المستمر",
          desc: `كجزء من التزامنا بالتميز، تقدم CASCO برامج تعليم مستمر معتمدة لدعم المهندسين والمتخصصين التقنيين في الحفاظ على تراخيصهم وشهاداتهم. وتشمل مواضيع الدورات:`,
          list: [
            "لوحات مخصصة للمواقع الخطرة",
            "مكونات معترف بها وتأثيرها على شهادات السلامة",
            "سلامة لوحات الدوائر المطبوعة والمسافات المعيارية",
            "التوافق الكهرومغناطيسي",
            "سلامة شواحن المركبات الكهربائية (الاتحاد الأوروبي مقابل أمريكا الشمالية)",
            "معايير الأجهزة الطبية",
          ],
          footer: `يقدم جميع الدورات مدربون ذوو خبرة، ويمكن تقديمها في مراكز تدريب CASCO أو في مواقع العملاء مباشرة.`,
        },
      ],
    },
  };

  const t = translations[lang as "en" | "ar"];

  return (
    <section
      className={`relative w-full h-auto mb-10 ${
        isArabic ? "text-right" : "text-left"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* الديكور */}
      <DecorativeEllipse bottom="20px" right="20px" rotate={-50} opacity={1} />
      <DecorativeEllipse bottom="35px" right="5px" rotate={-240} opacity={1} />

      {/* البلوك الأزرق */}
      <div
        className="mx-auto h-full p-8 text-white rounded-2xl relative z-10"
        style={{
          background: "linear-gradient(180deg, #3993C4 0%, #1E4D66 100%)",
        }}
      >
        <h2
          className="font-bold"
          style={{
            fontSize: "25px",
            lineHeight: "61px",
            letterSpacing: "1%",
          }}
        >
          {t.title}
        </h2>
        <p
          style={{
            fontSize: "16px",
            lineHeight: "32px",
            marginTop: "10px",
          }}
        >
          {t.desc}
        </p>
      </div>

      {/* الأزرار */}
      <div
        className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 mb-10 ${
          isArabic ? "flex-row-reverse" : ""
        }`}
      >
        {[t.btn1, t.btn2].map((text, i) => (
          <button
            key={i}
            className="relative w-[400px] h-[45px] rounded-full font-medium text-[17px] leading-[32px] text-black"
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
            {text}
          </button>
        ))}
      </div>

      {/* الأقسام */}
      <div className="space-y-8">
        {t.sections.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-[#3B99CC] font-Rubik font-bold text-[25px] leading-[61px] tracking-[0.01em]">
              {section.title}
            </h2>
            <p className="text-[#333333] font-lato text-[16px] leading-[35px]">
              {section.desc}
            </p>

            <ul
              className={`list-disc ${
                isArabic ? "pr-6" : "pl-6"
              } text-[#333333] font-lato text-[16px] leading-[35px]`}
            >
              {section.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            {section.footer && (
              <p className="text-[#333333] font-lato text-[16px] leading-[35px] mt-4">
                {section.footer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Management;

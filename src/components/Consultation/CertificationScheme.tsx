


/* eslint-disable react-refresh/only-export-components */
import React, { useEffect, useState } from "react";
import MainNavbar from "../../components/MainNavbar/MainNavbar";
import { useLanguage } from "../../context/LanguageContext";
import { Mail } from "lucide-react";
import { FaPhoneAlt } from "react-icons/fa";
import ContactForm from "../TrainingPage/ContactForm";

type Props = {
  bgImage?: string;
};

export const translations = {
  en: {
    title: "Certification Scheme Development & Technical Program Design",
    consultationServices: "Consultation Services",
    product: "Product Certification",
    productDesc:
      "Guidance and support to ensure your products meet international standards and market requirements, enhancing trust and competitiveness.",
    management: "Management Certification",
    managementDesc:
      "Consultation for implementing and maintaining management systems (such as ISO standards), helping organizations improve efficiency, quality, and sustainability.",
    personal: "Personal Certification",
    personalDesc:
      "Support for individuals seeking professional certification to strengthen their qualifications, career prospects, and industry recognition.",
    labs: "Laboratories Certification",
    labsDesc:
      "Expert advice for laboratories to achieve accreditation, improve processes, and ensure accuracy and compliance in testing and analysis.",
    inspection: "Inspection Certification",
    inspectionDesc:
      "Consulting services to ensure your inspection processes meet global certification standards, increasing reliability and credibility.",
    proficiency: "Proficiency Testing Certification",
    proficiencyDesc:
      "Helping laboratories and organizations participate in or establish proficiency testing programs to verify performance and maintain quality standards.",
    scheme: "Certification Scheme Development & Technical Program Design",
    schemeDesc:
      "Design and development of customized certification schemes and technical programs tailored to industry needs, ensuring relevance, compliance, and practical application.",
    contactTitle: "Contact our procurement experts",
    phone: "Phone",
    email: "Email",
    partner: "Partner",
    learnMoreTitle: "Learn more about our Procurement services",
    learnMoreList: [
      "Procurement vision and strategy",
      "Category management",
      "Strategic sourcing",
      "Procurement organisation",
      "Value and cost optimisation",
      "Supplier relationship management",
      "Supplier innovation",
      "Source to pay",
      "Digital procurement",
    ],
  },
  ar: {
    title: "تطوير أنظمة الشهادات وتصميم البرامج الفنية",
    consultationServices: "خدمات الاستشارة",
    product: "شهادات المنتجات",
    productDesc:
      "تقديم الإرشاد والدعم لضمان مطابقة منتجاتك للمعايير الدولية ومتطلبات السوق، مما يعزز الثقة والتنافسية.",
    management: "شهادات الإدارة",
    managementDesc:
      "الاستشارات الخاصة بتطبيق وصيانة أنظمة الإدارة (مثل معايير ISO) لمساعدة المؤسسات على تحسين الكفاءة والجودة والاستدامة.",
    personal: "الشهادات الشخصية",
    personalDesc:
      "دعم الأفراد للحصول على شهادات مهنية تعزز مؤهلاتهم وفرصهم الوظيفية والاعتراف بهم في الصناعة.",
    labs: "شهادات المختبرات",
    labsDesc:
      "تقديم المشورة للمختبرات للحصول على الاعتماد وتحسين العمليات وضمان الدقة والالتزام في الاختبارات والتحاليل.",
    inspection: "شهادات التفتيش",
    inspectionDesc:
      "خدمات استشارية لضمان توافق عمليات التفتيش مع معايير الشهادات العالمية، مما يزيد الموثوقية والمصداقية.",
    proficiency: "شهادات اختبار الكفاءة",
    proficiencyDesc:
      "مساعدة المختبرات والمنظمات على المشاركة في أو إنشاء برامج اختبار الكفاءة للتحقق من الأداء والحفاظ على معايير الجودة.",
    scheme: "تطوير مخططات الشهادات وتصميم البرامج الفنية",
    schemeDesc:
      "تصميم وتطوير برامج اعتماد فنية مخصصة لتلبية احتياجات الصناعة، لضمان الملاءمة والامتثال والتطبيق العملي.",
    contactTitle: "تواصل مع خبراء المشتريات لدينا",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    partner: "الشريك",
    learnMoreTitle: "تعرف على المزيد حول خدمات المشتريات لدينا",
    learnMoreList: [
      "رؤية واستراتيجية المشتريات",
      "إدارة الفئات",
      "التوريد الاستراتيجي",
      "تنظيم المشتريات",
      "تحسين القيمة والتكلفة",
      "إدارة علاقات الموردين",
      "ابتكار الموردين",
      "من المصدر إلى الدفع",
      "المشتريات الرقمية",
    ],
  },
};

const CertificationScheme: React.FC<Props> = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";

  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-white">
      <MainNavbar scrolling={scrolling} bgColor="transparent" />

      {/* Hero Section */}
      <div className="w-screen flex items-center justify-center text-white bg-cover bg-center">
        <div className="w-full min-h-screen relative font-sans -mt-5 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center filter brightness-75"
            style={{ backgroundImage: `url("/images/login.jpg")` }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(23, 35, 43, 0.6) 23.56%, rgba(59, 153, 204, 0.6) 100%)",
            }}
          />
          <div className="relative z-10 w-full h-screen flex justify-center items-center text-center px-4">
            <h2
              className="font-semibold"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: "linear-gradient(90deg, #FFFFFF 0%, #3B99CC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "80px",
              }}
            >
              {t.title}
            </h2>
          </div>

          {/* White Box */}
          <div
            className={`absolute bottom-10 ${
              isArabic ? "right-0" : "left-0"
            } w-[30%] md:w-[40%] bg-white p-6 shadow-lg`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
              height: "60px",
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <section className="-mt-12 -mb-5 px-6 bg-[#fff] relative z-20">
        <div
          className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          {/* Left Side */}
          <div>
            <div className="max-w-2xl mx-auto p-6 -mt-20 md:p-10 shadow bg-white rounded-2xl">
              <h2 className="leading-tight text-[#3B99CC] font-semibold text-[25px]">
                {t.consultationServices}
              </h2>
              <p className="text-[#333] text-[16px] mt-4">
                {lang === "en"
                  ? "At Casco, we provide expert consultation services to help businesses, organizations, and individuals achieve compliance, efficiency, and excellence. Our specialized consultation covers a wide range of certification and technical areas:"
                  : "في شركة كاسكو، نقدم خدمات استشارية احترافية لمساعدة الشركات والمؤسسات والأفراد على تحقيق الامتثال والكفاءة والتميز. تغطي استشاراتنا مجموعة واسعة من مجالات الشهادات والتقنيات:"}
              </p>
            </div>

            {[
              { title: t.product, desc: t.productDesc },
              { title: t.management, desc: t.managementDesc },
              { title: t.personal, desc: t.personalDesc },
              { title: t.labs, desc: t.labsDesc },
              { title: t.inspection, desc: t.inspectionDesc },
              { title: t.proficiency, desc: t.proficiencyDesc },
              { title: t.scheme, desc: t.schemeDesc },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-4 md:gap-6 my-7">
                <h2 className="text-[#3B99CC] font-semibold text-[25px]">
                  {item.title}
                </h2>
                <p className="text-[#333] text-[16px]">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Side */}
          <section>
            {[1, 2].map((_, idx) => (
              <div
                key={idx}
                className={`flex items-center w-[70%] h-[25%] px-6 mt-10 ${
                  isArabic ? "mr-auto" : "ml-auto"
                } bg-cover bg-center relative`}
                style={{
                  backgroundImage: `
          url("/images/TrainingCard.png"),
          linear-gradient(180deg, rgba(59,153,204) 0%, rgba(30,77,102) 100%)
        `,
                  backgroundSize: "cover",
                }}
              >
                <div className="relative text-start text-white">
                  <div
                    className={`absolute ${
                      isArabic ? "-mt-14 -mr-6 right-0" : "-mt-12 -ml-6 left-0"
                    }`}
                    style={{
                      width: "435px",
                      height: "7px",
                      background: "#17242C",
                    }}
                  />
                  <h2 className="font-bold mb-5 text-[25px]">
                    {t.contactTitle}
                  </h2>

                  {/* Partner */}
                  <div className="flex flex-row items-center gap-3 mb-10 cursor-pointer">
                    <div className="w-14 h-14 flex items-center justify-center">
                      <img src="/images/me.jpeg" className="rounded-full" />
                    </div>
                    <div>
                      <p className="font-semibold">{t.partner}</p>
                      <p className="text-white/90">Hamza Ramadan</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-row items-center gap-3 mb-10 cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-[#141A1E5C] flex items-center justify-center">
                      <FaPhoneAlt className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">{t.phone}</p>
                      <p className="text-white/90">+94854546565</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-row items-center gap-3 mb-10 cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-[#141A1E5C] flex items-center justify-center">
                      <Mail className="text-white w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-semibold">{t.email}</p>
                      <p className="text-white/90">info@Casco.com</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* آخر بوكسين */}
            {[3, 4].map((_, idx) => (
              <div
                key={idx}
                className={`flex items-center w-[70%] h-[25%] px-6 mt-10 ${
                  isArabic ? "mr-auto" : "ml-auto"
                } relative bg-[#17242C]`}
              >
                <div className="relative text-start mb-7 text-white w-full">
                  <div
                    className={`mb-2 ${
                      isArabic ? "mt-3 -mr-6 right-0" : "-mt-1 -ml-6 left-0"
                    }`}
                    style={{
                      width: "435px",
                      height: "7px",
                      background: "#3B99CC",
                    }}
                  />
                  <h2
                    className={`font-bold text-[25px] mb-6 ${
                      isArabic ? "text-right" : "text-left"
                    }`}
                  >
                    {t.learnMoreTitle}
                  </h2>

                  <ul
                    className={`list-disc list-inside text-[16px] leading-[30px] space-y-2 ${
                      isArabic ? "text-right" : "text-left"
                    }`}
                  >
                    {t.learnMoreList.map((item, i) => (
                      <li
                        key={i}
                        className={i === 2 ? "text-[#3B99CC]" : "text-white"}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </section>
        </div>

        <div className="mt-[20%]" />
        <ContactForm />
      </section>
    </div>
  );
};



export default CertificationScheme
import { useState, useRef, useEffect } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/useLanguage";

type Service = {
  key: string;
  title: {
    en: string;
    ar: string;
  };
  subItems: {
    en: string[];
    ar: string[];
  };
};

const services: Service[] = [
  {
    key: "training",
    title: { en: "Training", ar: "التدريب" },
    subItems: {
      en: ["Online", "Onsite", "E-Learning"],
      ar: ["أونلاين", "في الموقع", "التعلم الإلكتروني"],
    },
  },
  {
    key: "consultation",
    title: { en: "Consultation", ar: "الاستشارات" },
    subItems: {
      en: [
        "Product Certification",
        "Management Certification",
        "Personal Certification",
        "Laboratories Certifiations",
        "Inspection Certification",
        "Proficiency Testing Certification",
        "Certification Scheme Development & Technical Program Design",
      ],
      ar: [
        "شهادات المنتجات",
        "شهادات الإدارة",
        "شهادات الأفراد",
        "شهادات المختبرات",
        "شهادات الفحص",
        "شهادات اختبارات الكفاءة",
        "تطوير أنظمة الشهادات وتصميم البرامج الفنية",
      ],
    },
  },
  {
    key: "digital",
    title: { en: "Digital Transformation for CABs", ar: "التحول الرقمي لهيئات المطابقة" },
    subItems: {
      en: ["System Upgrades", "Workflow Automation"],
      ar: ["تطوير الأنظمة", "أتمتة سير العمل"],
    },
  },
];

const ServicesMenu = () => {
  const [selectedKey, setSelectedKey] = useState("training");
  const selectedService = services.find((s) => s.key === selectedKey);
  const navigate = useNavigate();

  const { lang } = useLanguage();
  const isArabic = lang === "ar";
 const [isOpen, setIsOpen] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false); 
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubItemClick = (item: string) => {
    // ⚠️ تقدر تضيف نفس المنطق للـ Arabic لو ليها Routes مختلفة
    if (item === "Online" || item === "أونلاين") {
      navigate("/online");
    } else if (item === "Onsite" || item === "في الموقع") {
      navigate("/onsite");
    } else if (item === "E-Learning" || item === "التعلم الإلكتروني") {
      navigate("/e-Learning");
    } else if (item === "Product Certification" || item === "شهادات المنتجات") {
      navigate("/consultation");

    } else if (item === "Management Certification" || item === "شهادات الإدارة") {
      navigate("/ManagementCertification");
    
    } else if (item === "Personal Certification" || item === "شهادات الأفراد") {
      navigate("/PersonalCertification");
    
    } else if (item === "Laboratories Certifiations" || item === "شهادات المختبرات") {
      navigate("/LaboratoriesCertifiations");
    
    } else if (item === "Inspection Certification" || item === "شهادات الفحص") {
      navigate("/InspectionCertification");
    
    
    } else if (item === "Proficiency Testing Certification" || item ===  "شهادات اختبارات الكفاءة") {
      navigate("/TestingCertification");
    
    } else if (item === "Certification Scheme Development & Technical Program Design" || item ===  "تطوير أنظمة الشهادات وتصميم البرامج الفنية") {
      navigate("/CertificationScheme");
    
    } else if (item === "System Upgrades" || item === "تطوير الأنظمة") {
      navigate("/iCASCO");
    } else if (item === "Workflow Automation" || item === "أتمتة سير العمل") {
      navigate("/tailored");
    }
    setIsOpen(false);
  };
  if (!isOpen) return null;

  return (
    <div  ref={menuRef} className="fixed flex justify-center h-[72vh] top-0 left-0 w-screen mt-[70px] bg-[#3B99CC] z-50 overflow-auto">
      <div className={`p-8 flex flex-col ${isArabic ? "text-right" : "text-left"}`} dir={isArabic ? "rtl" : "ltr"}>
        {/* العنوان */}
        <h1 className="text-[40px] font-bold leading-[100%] tracking-[0] bg-gradient-to-r from-white to-white bg-clip-text text-transparent mb-5 mt-1">
          {isArabic ? "الخدمات" : "Services"}
        </h1>

        <div className="flex flex-row items-start gap-16">
          {/* العمود الأول (الخدمات) */}
          <div className="w-[500px] flex flex-col gap-4">
            {services.map((service) => (
              <button
  key={service.key}
  onClick={() => setSelectedKey(service.key)}
  className={`flex items-center gap-3 px-6 py-4 text-lg font-semibold transition rounded-md ${
    selectedKey === service.key
      ? "bg-white text-[#3498db]"
      : "hover:bg-white/10 text-white"
  }`}
>
  {isArabic ? (
    <>
      <span>{service.title.ar}</span>
      <IoIosArrowBack className="text-xl" />
    </>
  ) : (
    <>
      <span>{service.title.en}</span>
      <IoIosArrowForward className="text-xl" />
    </>
  )}
</button>

            ))}
          </div>

          {/* العمود الثاني (العناصر الفرعية) */}
          <div className="flex flex-col gap-3 w-[600px]">
            {selectedService &&
              (isArabic ? selectedService.subItems.ar : selectedService.subItems.en).map((item, idx) => (
                <div
  key={idx}
  onClick={() => handleSubItemClick(item)}
  className="flex items-center justify-start py-3 text-white border-b border-white/30 text-lg last:border-b-0 hover:cursor-pointer"
>
  {isArabic ? (
    <div className="flex items-center gap-3">
      <span>{item}</span>
      <IoIosArrowBack className="text-xl" />
    </div>
  ) : (
    <div className="flex items-center gap-3">
      <span>{item}</span>
      <IoIosArrowForward className="text-xl" />
    </div>
  )}
</div>

              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesMenu;

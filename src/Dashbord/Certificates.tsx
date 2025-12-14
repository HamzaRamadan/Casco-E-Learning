/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Award,
  CalendarDays,
  Download,
  FolderDot,
  LayoutGrid,
  Share2,
} from "lucide-react";
import Account from "./Account";
import Pagination from "../components/Pagination";
import jsPDF from "jspdf";
import { toast } from "react-toastify";
import { useState } from "react";
import { useLanguage } from "../context/useLanguage";
import { BsAward } from "react-icons/bs";

const certificates = [
  {
    id: 1,
    title: { en: "Introduction to UI Design", ar: "مقدمة في تصميم واجهة المستخدم" },
    professor: { en: "Dr. Sarah Johnson", ar: "د. سارة جونسون" },
    issued: "2023-08-10",
    image: "/images/certificate.jpeg",
    specialization: "UI/UX",
    active: true,
    downloaded: false,
  },
  {
    id: 2,
    title: { en: "Advanced React.js", ar: "ريأكت متقدم" },
    professor: { en: "Dr. Ahmed Nabil", ar: "د. أحمد نبيل" },
    issued: "2024-01-15",
    image: "/images/certificate.jpeg",
    specialization: "Frontend",
    active: false,
    downloaded: true,
  },
  {
    id: 3,
    title: { en: "Machine Learning Basics", ar: "أساسيات تعلم الآلة" },
    professor: { en: "Dr. Lina Samir", ar: "د. لينا سمير" },
    issued: "2024-03-22",
    image: "/images/certificate.jpeg",
    specialization: "AI",
    active: false,
    downloaded: false,
  },
  {
    id: 4,
    title: { en: "Fullstack Web Development", ar: "تطوير الويب فل ستاك" },
    professor: { en: "Dr. James Smith", ar: "د. جيمس سميث" },
    issued: "2023-12-01",
    image: "/images/certificate.jpeg",
    specialization: "Fullstack",
    active: false,
    downloaded: true,
  },
  {
    id: 5,
    title: { en: "Data Structures & Algorithms", ar: "هياكل البيانات والخوارزميات" },
    professor: { en: "Prof. Mariam Ali", ar: "بروف. مريم علي" },
    issued: "2024-05-07",
    image: "/images/certificate.jpeg",
    specialization: "Computer Science",
    active: false,
    downloaded: false,
  },
  {
    id: 6,
    title: { en: "Cloud Computing Essentials", ar: "أساسيات الحوسبة السحابية" },
    professor: { en: "Dr. Youssef Hassan", ar: "د. يوسف حسن" },
    issued: "2024-06-18",
    image: "/images/certificate.jpeg",
    specialization: "Cloud",
    active: false,
    downloaded: true,
  },
];

export default function CertificatesPage() {
  const [filterType, setFilterType] = useState<
    "all" | "thisYear" | "specializations"
  >("all");

  const { lang } = useLanguage(); 
  const isRTL = lang === "ar"; 

  const handleDownload = async (image: string, title: string) => {
    try {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.src = image;

      img.onload = () => {
        const pdf = new jsPDF({
          orientation: "landscape",
          unit: "pt",
          format: "a4",
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const imgWidth = img.width;
        const imgHeight = img.height;

        const scaleFactor = 0.8;
        const targetWidth = pageWidth * scaleFactor;
        const targetHeight = (imgHeight / imgWidth) * targetWidth;

        const x = (pageWidth - targetWidth) / 2;
        const y = (pageHeight - targetHeight) / 2;

        pdf.addImage(img, "JPEG", x, y, targetWidth, targetHeight);
        pdf.save(`${title}.pdf`);
      };
    } catch (error) {
      console.error("❌ خطأ أثناء إنشاء PDF:", error);
    }
  };

  const handleShare = async (image: string) => {
    try {
      await navigator.clipboard.writeText(window.location.origin + image);
      toast(lang === "ar" ? "✅ رابط الشهادة اتنسخ!" : "✅ Certificate link copied!");
    } catch (err) {
      console.error("فشل النسخ:", err);
      toast(lang === "ar" ? "❌ حصل خطأ!" : "❌ Something went wrong!");
    }
  };

  // 🧠 فلترة حسب نوع الفلتر
  const filteredCertificates = certificates.filter((cert) => {
    if (filterType === "thisYear") {
      return cert.issued.startsWith("2024");
    } else if (filterType === "specializations") {
      return [
        "AI",
        "Cloud",
        "UI/UX",
        "Frontend",
        "Fullstack",
        "Computer Science",
      ].includes(cert.specialization);
    }
    return true;
  });

  // 📊 الإحصائيات الديناميكية
  const totalCount = filteredCertificates.length;
  const thisYearCount = filteredCertificates.filter((c) =>
    c.issued.startsWith("2024")
  ).length;
  const specializationCount = new Set(
    filteredCertificates.map((c) => c.specialization)
  ).size;

  return (
    <div
      className={`min-h-screen w-full bg-white text-gray-900 ${
        isRTL ? "rtl" : "ltr"
      }`}
    >
      <div className="mt-44"></div>
      <Account />
      <div className="mx-auto max-w-[1200px] p-6">
        {/* العنوان والوصف */}
         <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`mt-24 sm:mt-20 md:mt-1 lg:mt-2 mb-5 font-bold ${
            lang === "ar" ? "text-right" : "text-left"
          }`}
        >
          <h1 className="text-lg sm:text-xl md:text-2xl font-inter font-semibold text-[24px] leading-[32px] "> 
          {lang === "ar" ? "الشهادات" : "Certificates"}
             </h1>
        </div>
        <p
          className={`text-gray-500 mb-6 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {lang === "ar"
            ? "جميع الشهادات التي حصلت عليها من الدورات التدريبية"
            : "All certificates earned from your training courses111"}
        </p>

        {/* زر إلغاء الفلتر */}
        {filterType !== "all" && (
          <button
            onClick={() => setFilterType("all")}
            className="mb-6 px-4 py-2 bg-gray-200 text-sm text-gray-700 rounded hover:bg-gray-300"
          >
            {lang === "ar" ? "عرض كل الشهادات" : "Show All Certificates"}
          </button>
        )}

        {/*  Cards - Clickable Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div
            onClick={() => setFilterType("all")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#FFEEE8] cursor-pointer hover:shadow-md"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-white text-lg text-[#FF7747]">
              <BsAward />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">{totalCount}</div>
              <div className="text-sm text-gray-600">
                {lang === "ar" ? "إجمالي الشهادات" : "Total Certificates"}
              </div>
            </div>
          </div>

          <div
            onClick={() => setFilterType("thisYear")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#EBEBFF] cursor-pointer hover:shadow-md"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#7457FF]">
              <FolderDot />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">{thisYearCount}</div>
              <div className="text-sm text-gray-600">
                {lang === "ar" ? "شهادات هذا العام" : "Certificates This Year"}
              </div>
            </div>
          </div>

          <div
            onClick={() => setFilterType("specializations")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#E1F7E3] cursor-pointer hover:shadow-md"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#23BD33]">
              <LayoutGrid />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] tracking-[0em] text-[#262626]">{specializationCount}</div>
              <div className="text-sm text-[#262626]">
                {lang === "ar" ? "تخصصات مختلفة" : "Different Specializations"}
              </div>
            </div>
          </div>
        </div>

        {/* 🧾 الشهادات */}
        <div className="mt-8  mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-lg  overflow-hidden border p-2"
              >
                 <div className="relative h-40 bg-gray-200 overflow-hidden rounded-md">
              <img
                src={cert.image}
                alt={cert.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                className="absolute top-2 right-2 p-1 rounded-full"
              >
                <Award size={32} strokeWidth={2.25} className="text-white"/>
              </button>
              </div>
              
              <div
                className={`"p-1 flex flex-col gap-3" ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                <h3 className="font-semibold text-sm line-clamp-2 text-black mt-2 ml-2" >{cert.title[lang]}</h3>
                <p className="text-sm text-[#868686] ml-2">{cert.professor[lang]}</p>
                <p className="text-sm text-gray-400 mt-1 flex items-center gap-1 border-t border-b border-gray-200 p-2">
  <CalendarDays className="w-5 h-5" />
  {lang === "ar" ? "تاريخ الإصدار:" : "Date Issued:"} {cert.issued}
</p>


                <div
                  className={`mt-auto flex items-center gap-2 pt-4 ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(cert.image);
                    }}
                    className="flex-1 flex items-center justify-center gap-1 border rounded-lg px-3 py-2 text-sm text-blue-600 bg-[#3B99CC1F] hover:bg-blue-200"
                  >
                    <Share2 size={16} /> {lang === "ar" ? "مشاركة" : "Share"}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(cert.image, cert.title[lang]);
                    }}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg px-3 py-2 text-sm text-[#23BD33] bg-[#23BD332E] hover:bg-green-300 hover:text-white"
                  >
                    <Download size={16} />{" "}
                    {lang === "ar" ? "تحميل" : "Download"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 📄 Pagination */}
        {filterType === "all" && <Pagination />}
      </div>
    </div>
  );
}

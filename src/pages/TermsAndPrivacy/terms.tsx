import { NavLink } from "react-router-dom";

interface TermsProps {
  lang: "en" | "ar";
}

export default function Terms({ lang }: TermsProps) {
  const isArabic = lang === "ar";

  const texts = {
    back: isArabic ? "رجوع" : "Back",
    title: isArabic ? "شروط الاستخدام" : "Terms of Use",
    updated: isArabic ? "آخر تحديث: سبتمبر 2025" : "Last Updated: September 2025",
    sections: isArabic
      ? [
          {
            title: "١| الحسابات",
            items: [
              "يجب عليك تقديم معلومات دقيقة عند إنشاء حساب.",
              "أنت مسؤول عن الحفاظ على سرية بيانات تسجيل الدخول الخاصة بك.",
            ],
          },
          {
            title: "٢| استخدام المنصة",
            items: [
              "يمكنك استخدام المنصة فقط لأغراض التعلم.",
              "مشاركة حسابك مع الآخرين غير مسموح بها.",
            ],
          },
          {
            title: "٣| محتوى الدورات",
            items: [
              "جميع مواد الدورات هي ملكية فكرية للمدرسين أو المنصة.",
              "غير مسموح بنسخ أو إعادة بيع أو توزيع المواد.",
            ],
          },
          {
            title: "٤| المدفوعات والاسترداد",
            items: [
              "إذا قمت بشراء دورات، يجب إتمام الدفع عبر بوابات الدفع الآمنة لدينا.",
              "الاسترداد يخضع لسياسة الاسترداد الخاصة بنا.",
            ],
          },
          {
            title: "٥| الإنهاء",
            items: [
              "قد نقوم بتعليق أو إنهاء حسابك إذا انتهكت هذه الشروط.",
            ],
          },
          {
            title: "٦| القانون الحاكم",
            items: ["تخضع هذه الشروط للقوانين المعمول بها في [بلدك]."],
          },
        ]
      : [
          {
            title: "1| Accounts",
            items: [
              "You must provide accurate information when creating an account.",
              "You are responsible for keeping your login details secure.",
            ],
          },
          {
            title: "2| Use of Platform",
            items: [
              "You may only use the platform for learning purposes.",
              "Sharing your account with others is not allowed.",
            ],
          },
          {
            title: "3| Course Content",
            items: [
              "All course materials are the intellectual property of the instructors or the platform.",
              "You are not allowed to copy, resell, or distribute course materials.",
            ],
          },
          {
            title: "4| Payments & Refunds",
            items: [
              "If you purchase courses, payments must be completed through our secure payment gateways.",
              "Refunds are subject to our refund policy.",
            ],
          },
          {
            title: "5| Termination",
            items: [
              "We may suspend or terminate your account if you violate these terms.",
            ],
          },
          {
            title: "6| Governing Law",
            items: [
              "These terms are governed by the applicable laws in [Your Country].",
            ],
          },
        ],
  };

  return (
    <div
      className="min-h-screen bg-gray-50 flex flex-col"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Header */}
      <header className="w-full bg-white shadow-sm flex items-center justify-center px-8 py-4">
        <NavLink to="/" className="text-blue-600 font-semibold text-xl">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.jpg"
              alt="CASCO"
              className="h-14 w-[200px] object-contain"
            />
          </div>
        </NavLink>
      </header>

      {/* Content */}
      <main className="flex-1 mx-auto">
        {/* Back Section */}
        <div className="bg-[#3B99CC1F] p-5 w-[1220px] opacity-100 relative">
          {/* Back link */}
          <div
            className={`absolute top-5 ${
              isArabic ? "right-5" : "left-5"
            }`}
          >
            <NavLink
              to="/"
              className="text-[#3E99C7] text-sm font-bold flex items-center gap-1"
            >
              {isArabic ? (
                <>
                  {texts.back} <span>→</span>
                </>
              ) : (
                <>
                  <span>←</span> {texts.back}
                </>
              )}
            </NavLink>
          </div>

          {/* Title + Date */}
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-2xl font-bold text-[#262626] mb-1">
              {texts.title}
            </h1>
            <p className="text-sm text-gray-500 mb-8">{texts.updated}</p>
          </div>
        </div>

        {/* Main Body */}
        <div className="bg-white py-10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              {/* Terms List */}
              <div className="space-y-6">
                {texts.sections.map((section, idx) => (
                  <div key={idx}>
                    <h2 className="font-semibold text-2xl text-[#07484A] flex items-center gap-2">
                      <span className="text-[#07484A]">{section.title}</span>
                    </h2>
                    <ul className="list-disc list-inside text-gray-600 text-sm mt-2 space-y-1 pl-6">
                      {section.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Illustration */}
              <div className="flex justify-center">
                <img
                  src="/images/terms.png"
                  alt="Terms Illustration"
                  className="w-64 h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

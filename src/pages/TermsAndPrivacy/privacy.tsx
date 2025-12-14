import { NavLink } from "react-router-dom";

interface PrivacyPolicyProps {
  lang: "en" | "ar";
}

export default function PrivacyPolicy({ lang }: PrivacyPolicyProps) {
  const isArabic = lang === "ar";

  const texts = {
    back: isArabic ? "رجوع" : "Back",
    title: isArabic ? "سياسة الخصوصية" : "Privacy Policy",
    updated: isArabic ? "آخر تحديث: سبتمبر 2025" : "Last Updated: September 2025",
    sections: isArabic
      ? [
          {
            title: "١| المعلومات التي نجمعها",
            items: [
              "البيانات الشخصية: الاسم، البريد الإلكتروني، كلمة المرور.",
              "نشاطك وتقدمك في الدورات.",
              "تفاصيل الدفع (عند إجراء عمليات شراء).",
            ],
          },
          {
            title: "٢| كيفية استخدامنا لمعلوماتك",
            items: [
              "لإنشاء حسابك وإدارته.",
              "لإتاحة الوصول إلى الدورات وتتبع تقدمك.",
              "لإرسال التحديثات أو الإشعارات أو العروض.",
            ],
          },
          {
            title: "٣| مشاركة المعلومات",
            paragraph:
              "لا نقوم ببيع بياناتك الشخصية. قد نشارك معلومات محدودة مع مزودي الدفع أو شركاء الخدمة عند الحاجة.",
          },
          {
            title: "٤| حماية البيانات",
            paragraph:
              "يتم تخزين بياناتك بشكل آمن، ونستخدم التشفير لحماية المعلومات الحساسة.",
          },
          {
            title: "٥| حقوقك",
            items: [
              "يمكنك طلب تحديث أو حذف معلوماتك الشخصية.",
              "يمكنك إلغاء الاشتراك في رسائل البريد الترويجية في أي وقت.",
            ],
          },
          {
            title: "٦| ملفات تعريف الارتباط (Cookies)",
            paragraph: "يستخدم موقعنا الكوكيز لتحسين تجربة التصفح الخاصة بك.",
          },
        ]
      : [
          {
            title: "1| Information We Collect",
            items: [
              "Personal details: name, email, password.",
              "Course activity and progress.",
              "Payment details (when making purchases).",
            ],
          },
          {
            title: "2| How We Use Your Information",
            items: [
              "To create and manage your account.",
              "To provide access to courses and track your progress.",
              "To send updates, notifications, or promotions.",
            ],
          },
          {
            title: "3| Sharing of Information",
            paragraph:
              "We do not sell your personal data. We may share limited information with payment providers or service partners as required.",
          },
          {
            title: "4| Data Protection",
            paragraph:
              "Your data is stored securely, and we use encryption to protect sensitive information.",
          },
          {
            title: "5| Your Rights",
            items: [
              "You can request to update or delete your personal information.",
              "You may opt out of receiving promotional emails at any time.",
            ],
          },
          {
            title: "6| Cookies",
            paragraph:
              "Our platform uses cookies to improve your browsing experience.",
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

        {/* Body */}
        <div className="bg-white py-10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              {/* Privacy List */}
              <div className="space-y-6">
                {texts.sections.map((section, idx) => (
                  <div key={idx}>
                    <h2 className="font-semibold text-2xl text-[#07484A] flex items-center gap-2">
                      <span className="text-[#07484A]">{section.title}</span>
                    </h2>
                    {section.items && (
                      <ul className="list-disc list-inside text-gray-600 text-sm mt-2 space-y-1 pl-6">
                        {section.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {section.paragraph && (
                      <p className="text-gray-600 text-sm mt-2 pl-6">
                        {section.paragraph}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Illustration */}
              <div className="flex justify-center">
                <img
                  src="/images/privacy.png"
                  alt="Privacy Illustration"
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

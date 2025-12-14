import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

interface FooterProps {
  lang: "en" | "ar";
}

export default function Footer({ lang }: FooterProps) {
  const isArabic = lang === "ar";

  const texts = {
    about:
      lang === "en"
        ? "Aliquam rhoncus ligula est, non pulvinar elit convallis nec. Donec mattis odio at."
        : "لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد.",
    topCategory: lang === "en" ? "TOP 4 CATEGORY" : "أفضل ٤ تصنيفات",
    categories: lang === "en"
      ? ["Development", "Finance & Accounting", "Design", "Business"]
      : ["البرمجة", "التمويل والمحاسبة", "التصميم", "الأعمال"],
    quickLinks: lang === "en" ? "QUICK LINKS" : "روابط سريعة",
    quick: lang === "en"
      ? ["About", "Contact", "Career"]
      : ["من نحن", "تواصل معنا", "الوظائف"],
    support: lang === "en" ? "SUPPORT" : "الدعم",
    supportLinks: lang === "en"
      ? ["Help Center", "FAQs", "Terms & Condition", "Privacy Policy"]
      : ["مركز المساعدة", "الأسئلة الشائعة", "الشروط والأحكام", "سياسة الخصوصية"],
    rights:
      lang === "en"
        ? "© 2025 • CASCO. Designed by team casco. All rights reserved"
        : "© ٢٠٢٥ • كاسكو. تصميم فريق كاسكو. جميع الحقوق محفوظة",
  };

  return (
    <footer
      className="bg-[#0D0D0D] text-gray-300 pt-12 pb-6"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-row flex-wrap justify-between gap-8 md:grid md:grid-cols-4 md:gap-10">
          {/* Logo + About */}
          <div className="flex flex-col min-w-[180px]">
            <img
              src="/images/logo (3).png"
              alt="CASCO Logo"
              className="h-20 w-full object-contain mb-4"
            />
            <p className="text-sm leading-relaxed text-gray-400 mb-4">{texts.about}</p>
            <div className="flex gap-3 mt-auto">
              {[Facebook, Instagram, Linkedin, Twitter, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="bg-[#363B4766] p-2 rounded hover:bg-[#3B99CC] transition"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Top Categories */}
          <div className="min-w-[120px]">
            <h3 className="text-white font-semibold mb-4">{texts.topCategory}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {texts.categories.map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="min-w-[120px]">
            <h3 className="text-white font-semibold mb-4">{texts.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {texts.quick.map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="min-w-[120px]">
            <h3 className="text-white font-semibold mb-4">{texts.support}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {texts.supportLinks.map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-gray-700 pt-4 flex flex-col md:flex-row items-center justify-center md:justify-between text-sm text-gray-400">
          <p className="text-center md:text-left">{texts.rights}</p>
        </div>
      </div>
    </footer>
  );
}

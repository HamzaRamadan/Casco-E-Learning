/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
import PhoneInput from "react-phone-input-2";
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    heading1: "Learn More",
    heading2: "Data Security &",
    heading3: "Intact Products",
    description1:
      "Would you like to learn more about our data security efforts as an organization or for one specific product?",
    description2: "Book a demo now and learn more!",
    firstName: "First Name*",
    lastName: "Last Name*",
    email: "Email*",
    phone: "Phone",
    company: "Company*",
    country: "Country*",
    business: "Business Area*",
    comment: "Questions or Comments",
    consent:
      "I have read the full Declaration of Consent, which is linked below, and hereby consent to receive information from Intact GmbH about topics, products, and services regarding my request via email as well as any other contact information I may provide.",
    readFull: "Read the full Declaration of Consent*",
    submit: "Submit",
  },
  ar: {
    heading1: "اعرف المزيد عن",
    heading2: "أمن البيانات و",
    heading3: "المنتجات السليمة",
    description1:
      "هل ترغب في معرفة المزيد عن جهودنا في مجال أمن البيانات كمؤسسة أو بخصوص منتج محدد؟",
    description2: "احجز عرضًا توضيحيًا الآن وتعرف أكثر!",
    firstName: "الاسم الأول*",
    lastName: "اسم العائلة*",
    email: "البريد الإلكتروني*",
    phone: "رقم الهاتف",
    company: "الشركة*",
    country: "الدولة*",
    business: "مجال العمل*",
    comment: "الأسئلة أو الملاحظات",
    consent:
      "لقد قرأت بيان الموافقة الكامل المرفق أدناه، وأوافق على استلام المعلومات من شركة Intact GmbH حول المواضيع والمنتجات والخدمات المتعلقة بطلبى عبر البريد الإلكتروني أو أي وسيلة تواصل أخرى قدمتها.",
    readFull: "اقرأ بيان الموافقة الكامل*",
    submit: "إرسال",
  },
};

const ContactForm = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen w-screen mt-32 bg-gray-100 flex items-center justify-center"
    >
      <div className="w-[90%] flex flex-col md:flex-row">
        {/* القسم الأيسر */}
        <div
          className={`w-full md:w-1/2 p-10 flex flex-col justify-center ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          <h1
            className="text-[50px] font-semibold leading-[100%] tracking-normal"
            style={{
              background: "linear-gradient(90deg, #333333 0%, #3B99CC 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t.heading1} <br />
            {t.heading2} <br />
            {t.heading3}
          </h1>

          <p className="text-[#59595A] text-[18px] my-3 font-normal leading-[150%]">
            {t.description1}
          </p>
          <p className="text-[#59595A] text-[18px] font-normal leading-[150%]">
            {t.description2}
          </p>
        </div>

        {/* القسم الأيمن (الفورم) */}
        <div className="w-full md:w-1/2 p-10 bg-white">
          <form className="space-y-4">
            {/* الاسم الأول */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.firstName}
              </label>
              <input
                type="text"
                placeholder={t.firstName}
                className="mt-1 w-full p-2 border border-gray-300 rounded"
              />
            </div>

            {/* اسم العائلة */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.lastName}
              </label>
              <input
                type="text"
                placeholder={t.lastName}
                className="mt-1 w-full p-2 border border-gray-300 rounded"
              />
            </div>

            {/* البريد الإلكتروني */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.email}
              </label>
              <input
                type="email"
                placeholder={t.email}
                className="mt-1 w-full p-2 border border-gray-300 rounded"
              />
            </div>

            {/* الهاتف */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.phone}
              </label>
              <div className="relative mt-1">
                <PhoneInput
                  country={"eg"}
                  inputClass="custom-phone-input !w-full !pr-12"
                  buttonClass="custom-flag-btn"
                  containerClass="custom-phone-container w-full"
                  dropdownClass="custom-dropdown"
                  placeholder="+20123456789"
                />
              </div>
            </div>

            {/* الشركة */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.company}
              </label>
              <input
                type="text"
                placeholder={t.company}
                className="mt-1 w-full p-2 border border-gray-300 rounded"
              />
            </div>

            {/* الدولة */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.country}
              </label>
              <select className="mt-1 w-full p-2 border border-gray-300 rounded">
                <option>{t.country}</option>
                <option>{isArabic ? "مصر" : "Egypt"}</option>
                <option>{isArabic ? "السعودية" : "Saudi Arabia"}</option>
                <option>{isArabic ? "الإمارات" : "UAE"}</option>
              </select>
            </div>

            {/* مجال العمل */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.business}
              </label>
              <select className="mt-1 w-full p-2 border border-gray-300 rounded">
                <option>{t.business}</option>
                <option>{isArabic ? "تكنولوجيا المعلومات" : "IT"}</option>
                <option>{isArabic ? "الجودة" : "Quality"}</option>
                <option>{isArabic ? "المبيعات" : "Sales"}</option>
              </select>
            </div>

            {/* التعليقات */}
            <div>
              <label className="text-sm font-medium text-[#1D2026]">
                {t.comment}
              </label>
              <textarea
                placeholder={t.comment}
                className="mt-1 w-full p-2 border border-gray-300 rounded h-24"
              />
            </div>

            {/* الموافقة */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1 w-[23px] h-[23px] bg-[#F7F7F8]"
              />
              <p className="text-[#59595A] text-[16px] leading-[150%]">
                {t.consent}{" "}
                <a href="#" className="underline decoration-solid">
                  {t.readFull}
                </a>
              </p>
            </div>

            {/* الزرار */}
            <button
              type="submit"
              className="bg-[#3B99CC] text-white px-6 py-2 transition"
            >
              {t.submit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;

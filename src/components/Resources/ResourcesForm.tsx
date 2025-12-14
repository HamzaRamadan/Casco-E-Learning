/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
    heading1: "Subscribe to Our ",
    heading2: "Newsletter",
    description1:
      "We regularly inform you about our software solutions, customer best practices, important events, and more.",
    description2: "You can unsubscribe at any time.",
    firstName: "First Name*",
    lastName: "Last Name*",
    email: "Email*",
    consent:
      "I have read the full Declaration of Consent, which is linked below, and hereby consent to receive information from Intact GmbH about topics, products, and services regarding my request via email as well as any other contact information I may provide.",
    readFull: "Read the full Declaration of Consent*",
    submit: "Submit",
  },
  ar: {
    heading1: "النشرة ",
    heading2: " الإخبارية",
    description1:"نقوم بانتظام بتزويدك بمعلومات حول حلولنا البرمجية، وأفضل ممارسات العملاء، والأحداث الهامة، والمزيد.",
    description2: "يمكنك إلغاء الاشتراك في أي وقت.",
    firstName: "الاسم الأول*",
    lastName: "اسم العائلة*",
    email: "البريد الإلكتروني*",
       consent:
      "لقد قرأت بيان الموافقة الكامل المرفق أدناه، وأوافق على استلام المعلومات من شركة Intact GmbH حول المواضيع والمنتجات والخدمات المتعلقة بطلبى عبر البريد الإلكتروني أو أي وسيلة تواصل أخرى قدمتها.",
    readFull: "اقرأ بيان الموافقة الكامل*",
    submit: "إرسال",
  },
};

const ResourcesForm = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isArabic = lang === "ar";

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="w-screen mt-32 bg-gray-100 flex items-center justify-center"
    >
      <div className="w-[90%] flex flex-col md:flex-row">
        {/*  left side */}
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
          </h1>

          <p className="text-[#59595A] text-[18px] my-3 font-normal leading-[150%]">
            {t.description1}
          </p>
          <p className="text-[#59595A] text-[18px] font-normal leading-[150%]">
            {t.description2}
          </p>
        </div>

        {/* right side*/}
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



export default ResourcesForm
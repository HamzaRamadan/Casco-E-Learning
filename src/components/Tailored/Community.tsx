/* eslint-disable react-refresh/only-export-components */
import { FaPlay } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

export const translations = {
  en: {
      sectionTitle: "Community-Based Software",
    descWebinars: "Software development is not a one-way street. The feedback and innovative power of the entire Intact Community allow us to build better solutions. We learn and adapt from the successes of our whole customer base to provide you with the best solutions to simplify your work and maximize profits.\n\nWe are continually collaborating with customers, partners, and stakeholders. We hold a yearly Intact Summit where current users and future customers can share experiences, learn from each other, and interact with Intact’s key staff. What’s special about the Intact Community is its outstanding openness and willingness to share know-how, best practices, and ideas for improvement. This unique quality makes the Intact Summit an invaluable experience.",
        summitDesc: "The Intact Summit is Intact’s annual community event for customers and selected stakeholders, including standard setters, accreditation bodies, certification bodies, and companies from industry and commerce. Attendees benefit from a wide range of presentation topics, from practical use cases to innovative solutions for everyday challenges."

},
ar: {
    sectionTitle: 'البرمجيات القائمة على المجتمع',
    descWebinars: "تطوير البرمجيات ليس طريقًا باتجاه واحد. تمكّننا ملاحظات وقوة الابتكار لمجتمع Intact بأكمله من بناء حلول أفضل. نتعلم ونتكيف من نجاحات جميع عملائنا لتقديم أفضل الحلول التي تبسط عملك وتعظم الأرباح.\n\nنحن نتعاون باستمرار مع العملاء والشركاء وأصحاب المصلحة. نقيم قمة Intact السنوية حيث يمكن للمستخدمين الحاليين والعملاء المستقبليين تبادل الخبرات والتعلم من بعضهم البعض والتفاعل مع موظفي Intact الرئيسيين. ما يميز مجتمع Intact هو انفتاحه الرائع واستعداده لمشاركة المعرفة وأفضل الممارسات والأفكار لتحسين الأداء. هذه الميزة الفريدة تجعل قمة Intact تجربة لا تقدر بثمن.",
        summitDesc: "قمة Intact هي حدث المجتمع السنوي لـ Intact للعملاء وأصحاب المصلحة المختارين، بما في ذلك محددوا المعايير، هيئات الاعتماد، هيئات الشهادات، والشركات من الصناعة والتجارة. يستفيد الحضور من مجموعة واسعة من الموضوعات، بدءًا من حالات الاستخدام العملية إلى الحلول المبتكرة للتحديات اليومية."

   
},
};
const Community = () => {
      const { lang } = useLanguage();
      const t = translations[lang];
      const isArabic = lang === "ar";
  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
        {/* Section Title */}
      <div className=" mx-auto flex justify-center items-center gap-3 my-10">
        <div className="bg-[#3B99CC]" style={{ width: "124px", height: "5px" }}></div>
        <h2 className="text-[#333333] font-semibold text-[30px]">{t.sectionTitle}</h2>
      </div>
      <div className="flex justify-center  px-4">
  <div className={`${lang === "ar" ? "text-right" : "text-left"} max-w-[900px] w-full`}>
    {t.descWebinars.split("\n\n").map((paragraph, idx) => (
      <p
        key={idx}
        className={`text-[#333333] font-normal text-[16px] leading-[44px] mb-6 ${
          lang === "ar" ? "font-arabic" : "font-lato"
        }`}
      >
        {paragraph}
      </p>
    ))}
</div>

</div>

 {/* Video Section */}
      <div className="relative flex justify-center items-center my-16">
        <img
          src="/images/vidICasco.jpg"
          alt="iCASCO Video"
          className="w-[80%] h-[80vh] object-cover"
        />
        <div
          className="absolute rounded-full bg-white p-6 flex items-center justify-center"
          style={{
            width: "80px",
            height: "80px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <FaPlay className="text-[#3B99CC] w-7 h-7" />
        </div>
      </div>
      <p className={`text-[#333333] mx-auto font-medium text-[16px] leading-[44px] text-center max-w-[900px] w-full`}>
  {t.summitDesc}
</p>


    </div>
  )
}

export default Community
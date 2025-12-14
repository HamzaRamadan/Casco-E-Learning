import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const BG1 = "/images/cead7d878c8abdc03ad05545c510140b.jpg";
const BG2 = "/images/7eb025e89eb45d2e7c36178af2c0a4a6.jpg";

export default function OperationalPage() {
  const { lang } = useLanguage();

  const texts1 = {
    en: {
      title: "Helping with",
      highlight: "strategic",
      challenges: "challenges",
      desc: "At ICASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
      list: [
        "Operating Model",
        "Working Capital Improvement",
        "Organisation and People",
        "Mergers and Acquisitions",
        "Competitiveness",
        "Operations agility",
      ],
    },
    ar: {
      title: "نساعد في",
      highlight: "الاستراتيجية",
      challenges: "التحديات",
      desc: "في ICASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه الخبير، والأدوات المبتكرة، وتجارب التعلم المؤثرة.",
      list: [
        "نموذج التشغيل",
        "تحسين رأس المال العامل",
        "المنظمة والأفراد",
        "الدمج والاستحواذ",
        "القدرة التنافسية",
        "مرونة العمليات",
      ],
    },
  };

  const texts2 = {
    en: {
      title: (
        <>
          Helping with{" "}
          <span className="relative inline-block">
            <span className="relative z-0 font-Poppins px-3 py-2 text-black">
              operational
            </span>
            <svg
              className="absolute inset-0 w-full h-full z-10"
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
            >
              <rect
                x="2"
                y="2"
                width="96"
                height="46"
                rx="20"
                ry="20"
                stroke="black"
                strokeWidth="1.8"
                fill="none"
              />
            </svg>
          </span>{" "}
          challenges
        </>
      ),
      desc: (
        <>
          At ICASCO, we help organizations achieve sustainable
          <br /> success through expert guidance, innovative tools, and
          <br /> impactful learning experiences.
        </>
      ),
      left: [
        "Sustainability",
        "Operational Performance",
        "New Products",
        "Procurement",
        "Supply Chain Planning",
        "Manufacturing",
        "Logistics",
        "Channels to Market",
      ],
      right: [
        "Transformation Management",
        "Digital and IT",
        "Finance",
        "SG&A",
        "HR",
        "Data and AI",
      ],
    },
    ar: {
      title: (
        <>
          المساعدة في{" "}
          <span className="relative inline-block">
            <span className="relative z-0 font-Poppins px-3 py-2 text-black">
              العمليات
            </span>
            <svg
              className="absolute inset-0 w-full h-full z-10"
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
            >
              <rect
                x="2"
                y="2"
                width="96"
                height="46"
                rx="20"
                ry="20"
                stroke="black"
                strokeWidth="1.8"
                fill="none"
              />
            </svg>
          </span>{" "}
          والتحديات
        </>
      ),
      desc: (
        <>
          في ICASCO، نساعد المؤسسات على تحقيق النجاح المستدام
          <br /> من خلال التوجيه المتخصص، الأدوات المبتكرة،
          <br /> وتجارب التعلم المؤثرة.
        </>
      ),
      left: [
        "الاستدامة",
        "الأداء التشغيلي",
        "المنتجات الجديدة",
        "المشتريات",
        "تخطيط سلسلة التوريد",
        "التصنيع",
        "الخدمات اللوجستية",
        "قنوات السوق",
      ],
      right: [
        "إدارة التحول",
        "الرقمنة وتقنية المعلومات",
        "المالية",
        "المصروفات العامة والإدارية",
        "الموارد البشرية",
        "البيانات والذكاء الاصطناعي",
      ],
    },
  };

  const t1 = texts1[lang as "en" | "ar"];
  const t2 = texts2[lang as "en" | "ar"];

  return (
    <div className="relative flex flex-col gap-32 overflow-visible">
      {/* ---------- Section 2 (فوق) ---------- */}
      <section className="w-full flex justify-center px-6 bg-[#fff] relative overflow-visible">
        <div className="relative w-[90%] mt-8">
          <svg className="absolute inset-0 w-0 h-0">
            <defs>
              <clipPath id="cardClip" clipPathUnits="objectBoundingBox">
                <path
                  d="
                    M0.35,0
                    Q0,0 0,0.35
                    V1
                    H1
                    V0
                    H0.35
                    Z
                  "
                />
              </clipPath>
            </defs>
          </svg>

          <div className="overflow-visible mt-10 bg-[#fffffff] relative rounded-2xl">
            <div className="absolute inset-0" style={{ clipPath: "url(#cardClip)" }}>
              <img src={BG2} alt="bg" className="w-full h-full object-cover" />
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    linear-gradient(
                      to bottom,
                      rgba(59,153,204,0.9) 0px,
                      rgba(59,153,204,0.9) 300px,
                      rgba(59,153,204,0.6) 100px,
                      rgba(59,153,204,0.6) 100%
                    )
                  `,
                }}
              />
              <div className="absolute inset-0 bg-black/12" />
            </div>

            <div className="relative px-8 -mt-12 md:px-12 lg:px-16 py-10 md:py-14 text-[#fff]">
              <div
                className={`max-w-2xl mx-auto p-10 mb-24 ${
                  lang === "ar" ? "text-right" : "text-center"
                }`}
              >
                <h2 className="text-2xl md:text-4xl font-semibold tracking-tight leading-tight">
                  {t2.title}
                </h2>
                <p className="mt-6 text-xs md:text-sm text-white font-Poppins font-medium">
                  {t2.desc}
                </p>
              </div>

              <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/4 rounded-lg overflow-hidden">
                  {t2.left.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between px-6 py-4 ${
                        i !== t2.left.length - 1 ? "border-b" : ""
                      }`}
                      style={{ borderColor: "#D9D9D947" }}
                    >
                      <span className="text-sm md:text-base">{item}</span>
                      <ArrowUpRight className="font-extrabold" />
                    </div>
                  ))}
                </div>

                <div className="bg-white/4 rounded-lg overflow-hidden">
                  {t2.right.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between px-6 py-4 ${
                        i !== t2.right.length - 1 ? "border-b" : ""
                      }`}
                      style={{ borderColor: "#D9D9D947" }}
                    >
                      <span className="text-sm md:text-base">{item}</span>
                      <ArrowUpRight className="font-extrabold" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  السهم بين السيكشنين  */}
      <img
        src="/images/arrowHome.png"
        alt="curve"
        className={`absolute z-20 ${
          lang === "ar" ? "left-8 md:left-44" : "right-8 md:right-44"
        } top-[41%]`}
        style={{
          width: "190px",
          height: "200px",
          transform:
            lang === "ar"
              ? "scale(1, -1) rotate(-90deg)" 
              : "scale(-1, -1) rotate(-90deg)", 
          filter: "brightness(0) invert(1)",
        }}
      />

      {/* ---------- Section 1 (تحت) ---------- */}
      <section className="w-full flex justify-center px-4 -mt-24 md:px-6 bg-white relative overflow-visible">
        <div className="relative w-[92%] h-auto">
          <div className="relative rounded-[18px] overflow-hidden shadow-2xl">
            <img src={BG1} alt="bg" className="w-full h-auto object-cover block" />
            <div
              className="absolute inset-0 pointer-events-none"
             
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="relative h-[80vh] w-[40%] md:w-[62%] lg:w-[45%] p-6 md:p-8 rounded-[12px]"
                style={{
                  background: "rgba(0,0,0,0.45)",
                  boxShadow: "0 10px 40px rgba(2,6,23,0.45)",
                }}
              >
                <div className="text-center mx-auto max-w-[520px]">
                  <h2 className="text-white text-lg md:text-2xl font-semibold leading-tight">
  {t1.title}{" "}
  <span className="relative inline-block">
    <span className="relative z-10 px-2 py-1 text-[#3B99CC]">
      {t1.highlight}
    </span>
    <svg
      className="absolute inset-0 w-full h-full z-10"
      viewBox="0 0 100 50"
      preserveAspectRatio="none"
    >
      <rect
        x="2"
        y="2"
        width="96"
        height="46"
        rx="20"
        ry="20"
        stroke="#3B99CC"
        strokeWidth="1.8"
        fill="none"
      />
    </svg>
  </span>{" "}
  {t1.challenges}
</h2>


                  <p className="text-white/80 text-xs md:text-sm mt-3 md:mt-4 font-medium">
                    {t1.desc}
                  </p>
                </div>

                <div className="mt-6 md:mt-8 space-y-3">
                  {t1.list.map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between px-4 md:px-6 py-3 md:py-4 rounded-md ${
                        lang === "ar" ? "text-right" : "text-left"
                      }`}
                      style={{
                        borderBottom:
                          idx !== t1.list.length - 1
                            ? "1px solid rgba(217,217,217,0.28)"
                            : "none",
                      }}
                    >
                      <div className="text-white text-sm md:text-base">{item}</div>
                      <ArrowUpRight className="font-extrabold text-white" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[18px] border border-white/6" />
          </div>
        </div>
      </section>
    </div>
  );
}

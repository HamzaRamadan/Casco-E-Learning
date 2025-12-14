import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
    cards: Array(12).fill({
      title: "Entity Management",
      subtitle: "All in one place.",
      description:
        "You got curious and want to know more about ICASCO? – Register for our free live webinar series with one of our ICASCO experts now!",
      img: "/images/5927257720241637507.jpg",
    }),
    keyBenefitsTitle: "Key Benefits",
    whoTitle: "Who Is It For?",
    whoText1:
      "Welcome to the future of audit and certification solutions with ICASCO. Our groundbreaking plug-and-play software is designed to transform the way management certification bodies (CBs) approach audits and streamline their certification processes.",
    whoText2:
      "With ICASCO, you’ll experience unmatched efficiency, optimized workflows, and the competitive edge your business deserves at a streamlined price.",
    whoText3:
      "You got curious and want to know more about ICASCO? – Register for our free live webinar series with one of our ICASCO experts now!",
    caseTitle: "ICASCO SAAS Case Study",
    caseText:
      "Read more about one of our customers’ experience with ICASCO.",
  },
  ar: {
    cards: Array(12).fill({
      title: "إدارة الكيانات",
      subtitle: "كل شيء في مكان واحد.",
      description:
        "هل أصبحت فضوليًا وتريد معرفة المزيد عن ICASCO؟ – سجّل الآن في سلسلة الندوات المباشرة المجانية مع أحد خبرائنا في ICASCO!",
      img: "/images/5927257720241637507.jpg",
    }),
    keyBenefitsTitle: "الفوائد الرئيسية",
    whoTitle: "لمن هذا النظام؟",
    whoText1:
      "مرحبًا بك في مستقبل حلول التدقيق ومنح الشهادات مع ICASCO. تم تصميم برنامجنا الثوري الجاهز للتشغيل لتغيير طريقة تعامل هيئات منح الشهادات مع عمليات التدقيق وتبسيط إجراءات منح الشهادات.",
    whoText2:
      "مع ICASCO، ستحصل على كفاءة لا مثيل لها، وتدفقات عمل محسّنة، وميزة تنافسية يستحقها عملك بسعر مناسب.",
    whoText3:
      "هل أصبحت مهتمًا وتريد معرفة المزيد عن ICASCO؟ – سجّل الآن في سلسلة الندوات المباشرة المجانية مع أحد خبرائنا!",
    caseTitle: "دراسة حالة ICASCO SAAS",
    caseText: "اقرأ المزيد عن تجربة أحد عملائنا مع ICASCO.",
  },
};

const VISIBLE_CARDS = 4;

const EntitySlider: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [currentIndex, setCurrentIndex] = useState(VISIBLE_CARDS);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const cards = t.cards;

  useEffect(() => {
    if (currentIndex >= cards.length + VISIBLE_CARDS) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(VISIBLE_CARDS);
      }, 500);
    }
    if (currentIndex <= 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(cards.length);
      }, 500);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!isTransitioning) {
      setTimeout(() => setIsTransitioning(true), 50);
    }
  }, [isTransitioning]);

  const totalDots = Math.ceil(cards.length / VISIBLE_CARDS);
  const isArabic = lang === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
      {/* Slider Section */}
      <section className="w-full py-16 bg-[#fff]">
        <div className="container mx-auto px-4 relative">
          {/* Left Arrow */}
          <div
            className={`absolute ${
              isArabic ? "-right-10" : "-left-10"
            } top-1/2 transform -translate-y-1/2 z-10`}
          >
            <div className="swiper-button-prev-custom bg-transparent border border-[#363B4766] shadow-md rounded-full p-3 cursor-pointer transition hover:border-[#3B99CC]">
              {isArabic ? (
                <FaChevronRight className="text-[#3B99CC]" />
              ) : (
                <FaChevronLeft className="text-[#3B99CC]" />
              )}
            </div>
          </div>

          {/* Right Arrow */}
          <div
            className={`absolute ${
              isArabic ? "-left-10" : "-right-10"
            } top-1/2 transform -translate-y-1/2 z-10`}
          >
            <div className="swiper-button-next-custom bg-transparent border border-[#363B4766] shadow-md rounded-full p-3 cursor-pointer transition hover:border-[#3B99CC]">
              {isArabic ? (
                <FaChevronLeft className="text-[#3B99CC]" />
              ) : (
                <FaChevronRight className="text-[#3B99CC]" />
              )}
            </div>
          </div>

          {/* Swiper */}
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            spaceBetween={30}
            slidesPerView={4}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
          >
            {cards.map((card, i) => (
              <SwiperSlide key={i}>
                <div
                  className="bg-[#F4F4F4] mb-10 overflow-hidden transition-all duration-300 rounded-lg hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]"
                  style={{
                    boxShadow:
                      "0 4px 15px rgba(0,0,0,0.1), 0 0 20px rgba(0,0,0,0.08)",
                  }}
                >
                  <div className="relative">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-40 object-cover"
                    />

                    {/* Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="relative flex items-center justify-center rounded-full bg-white"
                        style={{ width: "90px", height: "90px" }}
                      >
                        <div
                          className="absolute inset-0 rounded-full border-[10px]"
                          style={{ borderColor: "#3B99CC" }}
                        ></div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="#3B99CC"
                          viewBox="0 0 512 512"
                          width="45"
                          height="45"
                        >
                          <path d="M256 0C114.624 0 0 57.312 0 128v256c0 70.688 114.624 128 256 128s256-57.312 256-128V128C512 57.312 397.376 0 256 0zM256 48c110.528 0 208 39.424 208 80s-97.472 80-208 80S48 168.576 48 128 145.472 48 256 48zM256 464c-110.528 0-208-39.424-208-80V320.96c38.368 33.856 115.776 55.04 208 55.04s169.632-21.184 208-55.04V384C464 424.576 366.528 464 256 464zM256 352c-110.528 0-208-39.424-208-80v-47.04c38.368 33.856 115.776 55.04 208 55.04s169.632-21.184 208-55.04V272C464 312.576 366.528 352 256 352z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="pt-10 pb-16 px-6 text-center">
                    <h3 className="text-2xl font-bold text-[#333333] mb-1 leading-snug whitespace-pre-line">
                      {card.title.replace(" ", "\n")}
                    </h3>
                    <p className="text-[#000000A6] text-sm mt-1">
                      {card.subtitle}
                    </p>
                    <p className="text-[#555555] text-sm mt-3 leading-6">
                      {card.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalDots }).map((_, i) => (
              <button
                key={i}
                onClick={() =>
                  setCurrentIndex(i * VISIBLE_CARDS + VISIBLE_CARDS)
                }
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  Math.floor((currentIndex - VISIBLE_CARDS) / VISIBLE_CARDS) ===
                  i
                    ? "bg-[#3B99CC]"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </section>

   

     
    </div>
  );
};

export default EntitySlider;


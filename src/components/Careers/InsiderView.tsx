/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useLanguage } from "../../context/useLanguage"; // 👈 نفس الكونتكست اللي عندك

const data = [
  {
    text: {
      en: "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
      ar: "في شركة iCASCO، نساعد المؤسسات على تحقيق النجاح المستدام من خلال التوجيه المتخصص، والأدوات المبتكرة، وتجارب التعلم الفعّالة.",
    },
    name: { en: "Ahmed Khaled", ar: "أحمد خالد" },
    country: { en: "Egypt", ar: "مصر" },
    image: "/images/download.jpeg",
  },
  {
    text: {
      en: "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
      ar: "نحن في iCASCO نساعد المؤسسات على النجاح عبر التوجيه والخبرة وأدوات التعلم الحديثة.",
    },
    name: { en: "Ahmed Hassan", ar: "أحمد حسن" },
    country: { en: "Egypt", ar: "مصر" },
    image: "/images/download.jpeg",
  },
  {
    text: {
      en: "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
      ar: "ندعم المؤسسات بخطط تطوير فعّالة واستراتيجيات تعلم مبتكرة في iCASCO.",
    },
    name: { en: "Omar Khaled", ar: "عمر خالد" },
    country: { en: "Egypt", ar: "مصر" },
    image: "/images/download.jpeg",
  },
  {
    text: {
      en: "At iCASCO, we help organizations achieve sustainable success through expert guidance, innovative tools, and impactful learning experiences.",
      ar: "نؤمن في iCASCO بأن النجاح المستدام يبدأ بالتعليم والتطوير المستمر.",
    },
    name: { en: "Omar Ahmed", ar: "عمر أحمد" },
    country: { en: "Egypt", ar: "مصر" },
    image: "/images/download.jpeg",
  },
];

const InsiderView: React.FC = () => {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="py-20 bg-white text-center relative overflow-hidden"
    >
      {/* ✅ العنوان والوصف */}
      <div className="relative max-w-[1000px] mx-auto mb-12">
  <h2 className="text-3xl font-bold text-[#0072b1] mb-2">
    {isArabic ? "آراء من داخل الشركة" : "Insider’s View"}
  </h2>
  <p className="text-gray-600 max-w-2xl mx-auto">
    {isArabic
      ? "نقدم لكم نظرة من داخل iCASCO، حيث يشارك فريق العمل تجاربهم الشخصية وخبراتهم."
      : "Here is an insider’s view of people who work for iCASCO and their personal experiences."}
  </p>

  {/* ⬅️ السهم الشمال */}
  <div
    ref={prevRef}
    className={`absolute ${
      isArabic ? "-left-20" : "-left-20"
    } top-1/2 -translate-y-1/2 z-50 pointer-events-auto`}
  >
    <div className="bg-transparent border border-[#3B99CC] rounded-full p-3 cursor-pointer transition hover:border-[#0072b1]">
      <IoIosArrowBack className="text-[#3B99CC] text-lg" />
    </div>
  </div>

  {/* ➡️ السهم اليمين */}
  <div
    ref={nextRef}
    className={`absolute ${
      isArabic ? "-right-20" : "-right-20"
    } top-1/2 -translate-y-1/2 z-50 pointer-events-auto`}
  >
    <div className="bg-transparent border border-[#3B99CC] rounded-full p-3 cursor-pointer transition hover:border-[#0072b1]">
      <IoIosArrowForward className="text-[#3B99CC] text-lg" />
    </div>
  </div>
</div>

      {/* ✅ السلايدر */}
      <div className="max-w-[1600px] mx-auto px-[100px]">
        <Swiper
          modules={[Navigation]}
          onBeforeInit={(swiper) => {
            const navigation = swiper.params.navigation as any;
            navigation.prevEl = prevRef.current;
            navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          loop={true}
          centeredSlides={true}
          centeredSlidesBounds={true}
          slidesPerGroup={1}
          spaceBetween={20}
          slidesPerView={3.6}
          grabCursor={true}
          className="pb-12"
          dir={isArabic ? "rtl" : "ltr"} 
          breakpoints={{
            0: { slidesPerView: 1.2, spaceBetween: 20 },
            768: { slidesPerView: 2.4, spaceBetween: 25 },
            1024: { slidesPerView: 3.6, spaceBetween: 30 },
          }}
        >
          {data.map((item, index) => (
            <SwiperSlide key={index}>
              <div
                className="text-white shadow-md p-8 flex flex-col justify-between h-[400px] max-w-[380px] mx-auto border border-white/30"
                style={{
                  backgroundColor: index % 2 === 0 ? "#3B99CC" : "#4C8DB0",
                }}
              >
                <p className="text-base leading-relaxed mb-6 text-start">
                  {isArabic ? item.text.ar : item.text.en}
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={item.image}
                    alt={isArabic ? item.name.ar : item.name.en}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold">
                      {isArabic ? item.name.ar : item.name.en}
                    </h4>
                    <p className="text-sm opacity-80">
                      {isArabic ? item.country.ar : item.country.en}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default InsiderView;

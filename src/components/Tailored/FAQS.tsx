/* eslint-disable react-refresh/only-export-components */
import React, { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';


export const translations = {
  en: {
    faq: [
      {
        question: "What payment methods do you accept for online purchases?",
        answer:
          "We accept all major credit cards, PayPal, and Apple Pay for your convenience. Yes, once your order ships, you'll receive a tracking number via email. Yes, we have a rewards program where you can earn points for every purchase.",
      },
      {
        question: "How long does shipping usually take?",
        answer:
          "Shipping usually takes 3-7 business days depending on your location. You will receive tracking information once your order is shipped.",
      },
      {
        question: "Can I return an item if I’m not satisfied?",
        answer:
          "Yes, you can return any item within 30 days of receipt, provided it is in its original condition.",
      },
      {
        question: "Do you offer gift cards?",
        answer:
          "Yes, we offer digital gift cards that can be used for purchases on our platform.",
      },
      {
        question: "Is there a loyalty program for frequent shoppers?",
        answer:
          "Yes, our loyalty program rewards points for each purchase, which can be redeemed for discounts.",
      },
      {
        question: "Can I track my order after it’s been placed?",
        answer:
          "Yes, you will receive a tracking number by email to monitor your shipment.",
      },
      {
        question: "What should I do if I receive a damaged item?",
        answer:
          "Please contact our support immediately with photos of the damaged item for a replacement or refund.",
      },
      {
        question: "How can I monitor the status of my order after I place it?",
        answer:
          "You can track your order through your account dashboard or using the tracking link sent to your email.",
      },
    ],
  },
  ar: {
    faq: [
      {
        question: "ما هي طرق الدفع المتاحة لشراء المنتجات عبر الإنترنت؟",
        answer:
          "نقبل جميع بطاقات الائتمان الرئيسية وPayPal وApple Pay لتسهيل عملية الدفع. بعد شحن طلبك، ستتلقى رقم تتبع عبر البريد الإلكتروني. لدينا أيضًا برنامج مكافآت يكسبك نقاطًا عن كل عملية شراء.",
      },
      {
        question: "كم يستغرق الشحن عادةً؟",
        answer:
          "عادةً ما يستغرق الشحن من 3 إلى 7 أيام عمل حسب موقعك. ستتلقى معلومات التتبع بمجرد شحن طلبك.",
      },
      {
        question: "هل يمكنني إرجاع المنتج إذا لم أكن راضيًا؟",
        answer:
          "نعم، يمكنك إرجاع أي منتج خلال 30 يومًا من الاستلام بشرط أن يكون في حالته الأصلية.",
      },
      {
        question: "هل تقدمون بطاقات هدايا؟",
        answer:
          "نعم، نقدم بطاقات هدايا رقمية يمكن استخدامها للشراء على منصتنا.",
      },
      {
        question: "هل هناك برنامج ولاء للعملاء المتكررين؟",
        answer:
          "نعم، يكافئ برنامج الولاء الخاص بنا النقاط عن كل عملية شراء، ويمكن استبدالها للحصول على خصومات.",
      },
      {
        question: "هل يمكنني تتبع طلبي بعد تقديمه؟",
        answer:
          "نعم، ستتلقى رقم تتبع عبر البريد الإلكتروني لمراقبة شحنتك.",
      },
      {
        question: "ماذا أفعل إذا استلمت منتجًا تالفًا؟",
        answer:
          "يرجى الاتصال بالدعم فورًا مع صور المنتج التالف لاستبداله أو استرداد المبلغ.",
      },
      {
        question: "كيف يمكنني متابعة حالة طلبي بعد تقديمه؟",
        answer:
          "يمكنك تتبع طلبك من خلال لوحة حسابك أو باستخدام رابط التتبع المرسل إلى بريدك الإلكتروني.",
      },
    ],
  },
};


const FAQS: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-16 text-[#333333]">
      {/* العنوان */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          {lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQs'}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
          {lang === 'ar'
            ? 'هذه بعض الأسئلة الأكثر شيوعًا حول حلول Intact Platform. إذا لم تجد سؤالك، لا تتردد في التواصل معنا.'
            : 'These are some of the most common questions we get asked about the Intact Platform solutions. If your question is not covered, feel free to get in touch.'}
        </p>
      </div>

      {/* قائمة الأسئلة */}
      <div className="space-y-6">
        {t.faq.map((item, index) => (
          <div key={index} className="border-b pb-4">
            <button
              className={`flex justify-between items-center w-full text-left ${
                lang === 'ar' ? 'flex-row-reverse' : ''
              }`}
              onClick={() => toggleFAQ(index)}
            >
              <span className={`font-medium text-sm sm:text-base`}>
                {item.question}
              </span>
              <span className="text-gray-500 text-sm">
                {openIndex === index ? <FaMinus /> : <FaPlus />}
              </span>
            </button>

            {openIndex === index && item.answer && (
              <p
                className={`mt-2 text-gray-600 text-sm leading-relaxed ${
                  lang === 'ar' ? 'text-right font-arabic' : 'text-left font-lato'
                }`}
              >
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>




      
    </div>
  );
};

export default FAQS;

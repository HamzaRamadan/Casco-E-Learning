/* eslint-disable @typescript-eslint/no-unused-vars */
import { type JSX, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../../context/utils";

interface ForgotPasswordProps {
  lang: "en" | "ar";
}

export default function ForgotPassword({ lang }: ForgotPasswordProps): JSX.Element {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // النصوص حسب اللغة
  const texts = {
    title: lang === "en" ? "Forgot Your Password?" : "نسيت كلمة المرور؟",
    subtitle:
      lang === "en"
        ? "Enter your registered email address to reset your password."
        : "أدخل بريدك الإلكتروني المسجل لإعادة تعيين كلمة المرور.",
    email: lang === "en" ? "Email" : "البريد الإلكتروني",
    emailPlaceholder: lang === "en" ? "Enter your Email" : "أدخل بريدك الإلكتروني",
    sendBtn: lang === "en" ? "Send" : "إرسال",
    error: lang === "en" ? "Something went wrong, try again." : "حدث خطأ، حاول مرة أخرى.",
  };

  const handleSubmit = async () => {
    setError("");
    if (!email) return setError(lang === "en" ? "Email is required" : "البريد الإلكتروني مطلوب");

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (data.success) {
        // نجاح → روح لصفحة التاكيد
        navigate("/verification", { state: { email } });
      } else {
        setError(data.message || texts.error);
      }
    } catch (err) {
      setError(texts.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`relative min-h-screen w-full bg-white text-slate-900 overflow-hidden ${
        lang === "ar" ? "direction-rtl" : "direction-ltr"
      }`}
      dir={lang === "ar" ? "rtl" : "ltr"} // قلب الاتجاه
    >
      {/* Background decorative layer */}
      <div className="pointer-events-none absolute inset-0">
        {/* Left photo wedge */}
        <div
          className="absolute left-[-15%] top-[-12%] h-[140%] w-[55%] overflow-hidden"
          style={{
            clipPath:
              "polygon(0% 25%, 35% 0%, 100% 54%, 100% 55%, 35% 100%, 0% 75%)",
          }}
        >
          <img
            src="/images/login.jpg"
            alt="Login Left"
            className="h-full w-full object-cover"
            style={{ filter: "brightness(0.65)" }}
          />
        </div>

        {/* Right photo wedge */}
        <div
          className="absolute right-[-15%] top-[-12%] h-[140%] w-[55%] overflow-hidden"
          style={{
            clipPath:
              "polygon(0% 45%, 65% 0%, 100% 25%, 100% 75%, 65% 100%, 0% 55%)",
          }}
        >
          <img
            src="/images/login.jpg"
            alt="Login Right"
            className="h-full w-full object-cover"
            style={{ filter: "brightness(0.65)" }}
          />
        </div>

        {/* Blue diagonal accents */}
        <div
          className="absolute left-[28%] -bottom-[35%] w-[32rem] h-[30rem] -rotate-45 opacity-60"
          style={{
            border: "16px solid #2692d4",
            opacity: 0.4,
            borderRadius: "3rem",
            clipPath: "inset(0 0 90% 0)",
          }}
        />
        <div
          className="absolute top-[3%] -right-[5%] w-[32rem] h-[32rem] -rotate-45"
          style={{
            borderTop: "20px solid #3B99cc",
            borderRadius: "3rem",
          }}
        />
      </div>

      {/* Main content wrapper */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Auth card */}
        <div className="w-full max-w-[460px] rounded-2xl bg-white shadow-[0_25px_60px_rgba(16,24,40,0.12)] ring-1 ring-slate-100">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6">
            <button className="text-black hover:text-gray-700 font-bold text-2xl">
              ✕
            </button>
          </div>

          <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold text-center mb-4">{texts.title}</h2>
            <p className="text-gray-600 text-center mb-6">{texts.subtitle}</p>

            {/* Input + Label */}
            <div className="mb-6">
              <label
                className={`block text-sm font-medium text-slate-700 mb-2 ${
                  lang === "ar" ? "text-right" : "text-left"
                }`}
              >
                <span className="font-bold">{texts.email}</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={texts.emailPlaceholder}
                className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                  lang === "ar" ? "text-right" : "text-left"
                }`}
              />
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            {/* Button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="block w-full text-center bg-[#3B99cc] text-white py-3 rounded-lg hover:bg-[#338ab8] transition disabled:opacity-50"
            >
              {loading ? (lang === "en" ? "Sending..." : "جارٍ الإرسال...") : texts.sendBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

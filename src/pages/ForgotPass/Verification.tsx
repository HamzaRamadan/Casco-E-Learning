import { ChevronLeft } from "lucide-react";
import { useState, type JSX } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface VerificationProps {
  lang: "en" | "ar";
}

export default function Verification({ lang }: VerificationProps): JSX.Element {
  const [codes, setCodes] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const texts = {
    title: lang === "en" ? "Verification Code" : "كود التحقق",
    subtitle:
      lang === "en"
        ? "We’ve sent a password reset code to your email. Please check your inbox."
        : "لقد أرسلنا كود إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد",
    verifyBtn: lang === "en" ? "Verify" : "تحقق",
    backTitle:
      lang === "en"
        ? "Back to Forgot Password"
        : "العودة إلى نسيت كلمة المرور",
    invalidCode: lang === "en" ? "Invalid verification code" : "كود التحقق غير صحيح",
  };

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newCodes = [...codes];
      newCodes[index] = value;
      setCodes(newCodes);

      if (value && index < codes.length - 1) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerify = async () => {
    const otp = codes.join(""); // اجمع الكود كله
    setError("");

    try {
      const res = await axios.post("http://194.238.22.100:3000/api/v1/auth/verify-otp", {
        otp,
      });

      if (res.data.success) {
  const resetToken = res.data.data.resetToken;
  // خزن التوكن في localStorage
  localStorage.setItem("resetToken", resetToken);

  navigate("/resetPassword");
}
 else {
        setError(texts.invalidCode);
      }
    } catch (err) {
      setError(texts.invalidCode);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-white text-slate-900 overflow-hidden">
      {/* Background decorative layer */}
      <div className="pointer-events-none absolute inset-0">
        {/* Left photo wedge */}
        <div
          className="absolute left-[-15%] top-[-12%] h-[140%] w-[55%] overflow-hidden"
          style={{
            clipPath: "polygon(0% 25%, 35% 0%, 100% 54%, 100% 55%, 35% 100%, 0% 75%)",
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
            clipPath: "polygon(0% 45%, 65% 0%, 100% 25%, 100% 75%, 65% 100%, 0% 55%)",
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
        <div className="w-full max-w-[460px] rounded-2xl bg-white shadow-[0_25px_60px_rgba(16,24,40,0.12)] ring-1 ring-slate-100">
          <div className="flex items-center justify-between px-6 pt-6">
            <button
              onClick={() => navigate("/forgot")}
              title={texts.backTitle}
              className="text-black hover:text-gray-700 font-bold text-2xl flex items-center bg-transparent p-0 border-0 cursor-pointer"
            >
              <ChevronLeft aria-hidden="true" />
              <span className="sr-only">{texts.backTitle}</span>
            </button>
          </div>

          <div className="max-w-md mx-auto p-8 bg-white rounded-xl">
            <h2 className="text-2xl font-semibold text-center mb-2">{texts.title}</h2>
            <p className="text-gray-600 text-center mb-6 text-sm">{texts.subtitle}</p>

            <div className="flex justify-center gap-3 mb-6">
              {codes.map((code, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  maxLength={1}
                  value={code}
                  placeholder="0"
                  onChange={(e) => handleChange(e.target.value, index)}
                  className="w-12 h-12 text-center text-lg font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              ))}
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center mb-3">{error}</p>
            )}

            <button
              onClick={handleVerify}
              className="block w-full text-center bg-[#3B99cc] text-white py-3 rounded-lg hover:bg-[#338ab8] transition"
            >
              {texts.verifyBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

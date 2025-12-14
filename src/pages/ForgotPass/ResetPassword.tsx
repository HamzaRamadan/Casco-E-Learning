/* eslint-disable @typescript-eslint/no-explicit-any */
import { Eye, EyeOff } from "lucide-react";
import { useState, type JSX } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// import { useSearchParams } from "react-router-dom";
import { API_BASE } from "../../context/utils";

interface ResetPasswordProps {
  lang: "en" | "ar";
}

export default function ResetPassword({
  lang,
}: ResetPasswordProps): JSX.Element {
  const [show, setShow] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

 const token = localStorage.getItem("resetToken");


  const texts = {
    title: lang === "en" ? "Reset Your Password" : "إعادة تعيين كلمة المرور",
    subtitle:
      lang === "en"
        ? "Please choose a strong new password."
        : "يرجى اختيار كلمة مرور جديدة قوية.",
    newPassword: lang === "en" ? "New Password" : "كلمة المرور الجديدة",
    confirmPassword: lang === "en" ? "Confirm Password" : "تأكيد كلمة المرور",
    newPasswordPlaceholder: lang === "en" ? "Password" : "كلمة المرور",
    confirmPasswordPlaceholder:
      lang === "en" ? "Confirm New Password" : "تأكيد كلمة المرور",
    resetBtn: lang === "en" ? "Reset Password" : "إعادة تعيين كلمة المرور",
    showPassword: lang === "en" ? "Show password" : "عرض كلمة المرور",
    hidePassword: lang === "en" ? "Hide password" : "إخفاء كلمة المرور",
  };
 const handleReset = async () => {
  if (!token) {
    console.error("No reset token found");
    return navigate("/error");
  }

  if (newPassword !== confirmPassword) {
    console.error("Passwords do not match");
    return navigate("/error");
  }

  try {
    const res = await axios.post(`${API_BASE}/auth/reset-password`, {
      newPassword,
      confirmNewPassword: confirmPassword,
      resetToken: token, // هنا التوكن اللي جالك من verify-otp
    });

    if (res.status === 200) {
      // لو عايز تمسح التوكن بعد النجاح
      localStorage.removeItem("resetToken");
      navigate("/success");
    } else {
      navigate("/error");
    }
  } catch (err: any) {
    console.error("Reset error response:", err.response?.data || err.message);
    navigate("/error");
  }
};


  return (
    <div
      className="relative min-h-screen w-full bg-white text-slate-900 overflow-hidden"
      dir={lang === "ar" ? "rtl" : "ltr"}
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
            <h2 className="text-2xl font-semibold text-center mb-4">
              {texts.title}
            </h2>
            <p className="text-gray-600 text-center mb-6">{texts.subtitle}</p>

            {/* New Password */}
            <label
              className={`block text-sm font-medium text-slate-700 mb-2 ${
                lang === "ar" ? "text-right" : "text-left"
              }`}
            >
              <span className="font-bold">{texts.newPassword}</span>
            </label>
            <div className="relative my-2">
              <input
                type={show ? "text" : "password"}
                required
                placeholder={texts.newPasswordPlaceholder}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                  lang === "ar" ? "text-right pr-4" : "text-left pr-10"
                }`}
              />
              <button
                type="button"
                aria-label={show ? texts.hidePassword : texts.showPassword}
                onClick={() => setShow((s) => !s)}
                className={`absolute top-1/2 -translate-y-1/2 text-black hover:text-slate-700 ${
                  lang === "ar" ? "left-3" : "right-3"
                }`}
              >
                {show ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <label
              className={`block text-sm font-medium text-slate-700 mb-2 ${
                lang === "ar" ? "text-right" : "text-left"
              }`}
            >
              <span className="font-bold">{texts.confirmPassword}</span>
            </label>
            <div className="relative my-2">
              <input
                type={show ? "text" : "password"}
                required
                placeholder={texts.confirmPasswordPlaceholder}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                  lang === "ar" ? "text-right pr-4" : "text-left pr-10"
                }`}
              />
              <button
                type="button"
                aria-label={show ? texts.hidePassword : texts.showPassword}
                onClick={() => setShow((s) => !s)}
                className={`absolute top-1/2 -translate-y-1/2 text-black hover:text-slate-700 ${
                  lang === "ar" ? "left-3" : "right-3"
                }`}
              >
                {show ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="block w-full text-center bg-[#3B99cc] text-white py-3 rounded-lg hover:bg-[#338ab8] transition"
            >
              {texts.resetBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

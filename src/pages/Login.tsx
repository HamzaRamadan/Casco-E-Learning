/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState, type JSX } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { API_BASE } from "../context/utils";
import MainNavbar from "../components/MainNavbar/MainNavbar";

interface LoginProps {
  lang: "en" | "ar";
}

export default function Login({ lang }: LoginProps): JSX.Element {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // النصوص حسب اللغة
  const texts = {
    title: lang === "en" ? "Login" : "تسجيل الدخول",
    subtitle:
      lang === "en"
        ? "Welcome back! Please log in to access your account."
        : "مرحبًا بك مرة أخرى! الرجاء تسجيل الدخول للوصول إلى حسابك.",
    email: lang === "en" ? "Email" : "البريد الإلكتروني",
    emailPlaceholder: lang === "en" ? "Enter your Email" : "أدخل بريدك الإلكتروني",
    password: lang === "en" ? "Password" : "كلمة المرور",
    passwordPlaceholder: lang === "en" ? "Enter your Password" : "أدخل كلمة المرور",
    rememberMe: lang === "en" ? "Remember Me" : "تذكرني",
    forgotPassword: lang === "en" ? "Forgot Password?" : "نسيت كلمة المرور؟",
    loginBtn: lang === "en" ? "Login" : "تسجيل الدخول",
    or: lang === "en" ? "OR" : "أو",
    googleLogin: lang === "en" ? "Login with Google" : "تسجيل الدخول عبر جوجل",
    noAccount: lang === "en" ? "Don't have an account?" : "ليس لديك حساب؟",
    signUp: lang === "en" ? "Sign Up" : "إنشاء حساب",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error(lang === "en" ? "Please fill all fields." : "من فضلك املأ كل الحقول.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/auth/login`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("✅ Login Success:", res.data);

    
      if (res.data?.data?.token) {
  localStorage.setItem("token", res.data.data.token);
  window.dispatchEvent(new Event("login"));   // حدث الـ Navbar فورًا


}

console.log("✅ Login Response:", res.data);

toast.success(lang === "en" ? "Login successful!" : "تم تسجيل الدخول بنجاح!");
navigate("/dashboard");
} catch (err: any) {
  console.error("❌ Login Error:", err.response?.data);
  console.error("❌ Login Error:", err.response?.data.message);
  // toast.error(`${err.response?.data.message}`);
  const msg =
        err.response?.data?.message ||
        (lang === "en" ? "Login failed!" : "فشل تسجيل الدخول!");
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };
    const [scrolling, setScrolling] = useState(false);
  
  // متابعة الاسكرول
  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className="relative min-h-screen w-full bg-white text-slate-900 overflow-hidden"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
          <MainNavbar scrolling={scrolling} bgColor="#3B99CC" />

      {/* Background decorative layer */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[-15%] top-[-12%] h-[140%] w-[55%] overflow-hidden"
          style={{ clipPath: "polygon(0% 25%, 35% 0%, 100% 54%, 100% 55%, 35% 100%, 0% 75%)" }}
        >
          <img
            src="/images/login.jpg"
            alt="Login Left"
            className="h-full w-full object-content"
            style={{ filter: "brightness(0.65)" }}
          />
        </div>
        <div
          className="absolute right-[-15%] top-[-12%] h-[140%] w-[55%] overflow-hidden"
          style={{ clipPath: "polygon(0% 45%, 65% 0%, 100% 25%, 100% 75%, 65% 100%, 0% 55%)" }}
        >
          <img
            src="/images/login.jpg"
            alt="Login Right"
            className="h-full w-full object-cover"
            style={{ filter: "brightness(0.65)" }}
          />
        </div>
        <div
          className="absolute left-[28%] -bottom-[35%] w-[32rem] h-[30rem] -rotate-45 opacity-60"
          style={{
            border: "16px solid #2692d4",
            opacity: 0.4,
            borderRadius: "3rem",
            clipPath: "inset(0 0 50% 0)",
          }}
        />
        <div
          className="absolute top-[3%] -right-[5%] w-[32rem] h-[32rem] -rotate-45"
          style={{ borderTop: "20px solid #3B99cc", borderRadius: "3rem" }}
        />
      </div>

      {/* Main content */}
      <div
        className={`relative mx-auto flex min-h-screen max-w-6xl items-center px-4 sm:px-6 lg:px-8 ${
          lang === "ar" ? "justify-center " : "justify-center "
        }`}
      >
        <div className="w-full max-w-[460px] rounded-2xl bg-white shadow-[0_25px_60px_rgba(16,24,40,0.12)] ring-1 ring-slate-100">
          <div className="relative flex items-center justify-center px-6 pt-6">
  <button className="absolute left-6 text-black hover:text-gray-700 font-bold text-3xl"> ✕ </button>
  <div className="flex items-center justify-center">
    <img
      src="/images/logo.jpg"
      alt="Logo"
      className="w-[205px] h-[90px] object-contain"
    />
  </div>
</div>

          <div className="px-6 pb-8 pt-3 sm:px-8">
            <h1 className="text-center text-3xl font-bold tracking-tight text-black">
              {texts.title}
            </h1>
            <p className="mt-2 text-center text-sm text-black">{texts.subtitle}</p>

            {/* Form */}
            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              {/* Email */}
              <label className="block text-sm font-medium text-slate-700">
                <span className="font-bold">{texts.email}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={texts.emailPlaceholder}
                  required
                  className={`mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                    lang === "ar" ? "text-right" : "text-left"
                  }`}
                />
              </label>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  <span className="font-bold">{texts.password}</span>
                </label>
                <div className="relative mt-2">
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={texts.passwordPlaceholder}
                    required
                    className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 pr-10 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                      lang === "ar" ? "text-right" : "text-left"
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={show ? "Hide password" : "Show password"}
                    onClick={() => setShow((s) => !s)}
                    className={`absolute top-1/2 -translate-y-1/2 ${
                      lang === "ar" ? "left-3" : "right-3"
                    } text-black hover:text-slate-700`}
                  >
                    {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    {texts.rememberMe}
                  </label>
                  <button
                    onClick={() => navigate("/forgot")}
                    className="text-sm font-medium text-black hover:underline bg-transparent p-0 border-0 cursor-pointer"
                  >
                    {texts.forgotPassword}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#3B99cc] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1f8ecf] focus:outline-none focus:ring-4 focus:ring-sky-100"
              >
                {loading ? (lang === "en" ? "Loading..." : "جارٍ...") : texts.loginBtn}
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="my-4 h-px w-full bg-slate-200" />
                <span className="absolute left-1/2 top-[-0.9rem] -translate-x-1/2 bg-white px-3 text-xs font-medium uppercase tracking-wider text-slate-400">
                  {texts.or}
                </span>
              </div>

              <button
  type="button"
  onClick={() => {
    const googleAuthUrl = `${API_BASE}/auth/google`
    const width = 500;
    const height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    window.open(
      googleAuthUrl,
      "Google Login",
      `width=${width},height=${height},top=${top},left=${left}`
    );
  }}
  className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
>
  <GoogleMark className="h-5 w-5" />
  <span className="text-black">{texts.googleLogin}</span>
</button>


              {/* Footer */}
              <p className="text-center text-sm text-slate-600 mt-4">
                {texts.noAccount}{" "}
                <button onClick={() => navigate("/signUp")} className="text-black font-bold underline">
                  {texts.signUp}
                </button>
                <span className="ml-1">↗</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M44.5 20H24v8.5h11.8C34.9 33 30.3 36 24 36c-6.6 0-12-5.4-12-12S17.4 12 24 12c3.1 0 5.9 1.1 8 3.1l6-6.1C34.6 5.3 29.6 3.5 24 3.5 12 3.5 2.5 13 2.5 25S12 46.5 24 46.5c11.6 0 21-8.4 21-21 0-1.7-.2-3-0.5-4.5z"
        fill="#FFC107"
      />
      <path
        d="M6.3 14.7l7 5.1C15 16 19.1 12 24 12c3.1 0 5.9 1.1 8 3.1l6-6.1C34.6 5.3 29.6 3.5 24 3.5 16 3.5 8.9 8.1 6.3 14.7z"
        fill="#FF3D00"
      />
      <path
        d="M24 46.5c6.2 0 10.9-2 14.5-5.5l-6.7-5.5C29.8 37.3 27.1 38.5 24 38.5c-6.2 0-11.4-4.2-13.2-9.9l-7.1 5.5C6.4 41.7 14.5 46.5 24 46.5z"
        fill="#4CAF50"
      />
      <path
        d="M44.5 20H24v8.5h11.8c-1.1 2.8-3.4 5.1-6.3 6.5l6.7 5.5C39.4 37.8 45 33 45 25c0-1.7-.2-3-0.5-4.5z"
        fill="#1976D2"
      />
    </svg>
  );
}

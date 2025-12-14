/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState, type JSX } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./phone-rtl.css";
import "./toast.css"; // ملف استايل التوست
import { API_BASE } from "../context/utils";
import MainNavbar from "../components/MainNavbar/MainNavbar";

interface SignUpProps {
  lang: "en" | "ar";
}

export default function SignUp({ lang }: SignUpProps): JSX.Element {
  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
const [showCpassword, setShowCpassword] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  const navigate = useNavigate();

  const texts = {
    title: lang === "en" ? "Sign Up" : "إنشاء حساب",
    subtitle:
      lang === "en"
        ? "Create your account to access your courses."
        : " أنشئ حسابك للوصول إلى دوراتك.",
    username: lang === "en" ? "Username" : "اسم المستخدم",
    usernamePlaceholder:
      lang === "en" ? "Enter your Username" : "أدخل اسم المستخدم",
    email: lang === "en" ? "Email" : "البريد الإلكتروني",
    emailPlaceholder: lang === "en" ? "Enter your Email" : "أدخل بريدك الإلكتروني",
    phone: lang === "en" ? "Phone Number" : "رقم الهاتف",
    phonePlaceholder: lang === "en" ? "Enter your Phone" : "أدخل رقم الهاتف",
    password: lang === "en" ? "Password" : "كلمة المرور",
    passwordPlaceholder:
      lang === "en" ? "Enter your Password" : "أدخل كلمة المرور",
    cpassword: lang === "en" ? "Confirm Password" : "تأكيد كلمة المرور",
    cpasswordPlaceholder:
      lang === "en" ? "Confirm your Password" : "أعد إدخال كلمة المرور",
    agree: lang === "en" ? "I agree with" : "أوافق على",
    terms: lang === "en" ? "Terms of Use" : "شروط الاستخدام",
    privacy: lang === "en" ? "Privacy Policy" : "سياسة الخصوصية",
    signUpBtn: lang === "en" ? "Sign Up" : "إنشاء الحساب",
    or: lang === "en" ? "OR" : "أو",
    googleLogin: lang === "en" ? "Login with Google" : "تسجيل الدخول عبر جوجل",
    alreadyAccount: lang === "en" ? "Already have an account?" : "هل لديك حساب بالفعل؟",
    login: lang === "en" ? "Login" : "تسجيل الدخول",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agree) {
      toast.error(lang === "en" ? "You must agree to the terms." : "يجب الموافقة على الشروط.");
      return;
    }

    if (password !== cpassword) {
      toast.error(lang === "en" ? "Passwords do not match!" : "كلمتا المرور غير متطابقتين!");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/auth/register`,
        {
          username,
          email,
          password,
          cpassword,
          phone,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("✅ Response:", res.data);
      toast.success(lang === "en" ? "Registration successful!" : "تم إنشاء الحساب بنجاح!");
      navigate("/login");
    } catch (err: any) {
      console.error("❌ Error Response:", err.response?.data);
      // console.error("❌ Error Response:", err.response?.data.errors[0].message);
      toast.error(` ${err.response?.data.errors[0].message || err.message}`);
      const errorMessage =
        err.response?.data?.message ||
        (lang === "en" ? "Registration failed!" : "فشل التسجيل!");
      console.log(errorMessage);
    } finally {
      setLoading(false);
    }
  };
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
      className="relative min-h-screen w-full overflow-hidden bg-white text-slate-900"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
                <MainNavbar  scrolling={scrolling} bgColor="#3B99CC" />
    
      {/* Toast Container */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={true}
        closeOnClick
        pauseOnHover
        draggable
        toastClassName="custom-toast"
        className="custom-toast-body"
      />

      {/* Background decorative layer */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[-15%] top-[-14%] h-[120%] w-[55%] overflow-hidden"
          style={{
            clipPath: "polygon(0% 25%, 30% 0%, 100% 54%, 100% 55%, 35% 100%, 0% 75%)",
          }}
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

        <div
          className="absolute left-[19%] -bottom-[35%] w-[32rem] h-[35rem] -rotate-45 opacity-60"
          style={{
            border: "16px solid #2692d4",
            borderRadius: "3rem",
            clipPath: "inset(0 0 50% 0)",
            borderRight: "none",
            borderBottom: "none",
            borderLeft: "none",
          }}
        />
        <div
          className="absolute top-[5%] -right-[6%] w-[32rem] h-[40rem] -rotate-45"
          style={{
            borderTop: "20px solid #3B99cc",
            borderRadius: "3rem",
          }}
        />
      </div>

      {/* Main content wrapper */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 sm:px-6 lg:px-8 justify-center mt-5">
        {/* Auth card */}
        <div className="w-full max-w-[500px] rounded-2xl bg-white shadow-[0_25px_60px_rgba(16,24,40,0.12)] ring-1 ring-slate-100">
          {/* Header */}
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
            <h1 className="text-3xl font-bold tracking-tight text-black text-center">
              {texts.title}
            </h1>
            <p className="mt-2 text-sm text-black text-center">{texts.subtitle}</p>

            {/* Form */}
            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              {/* Username */}
              <label className="block text-sm font-medium text-slate-700">
                <span className="font-bold">{texts.username}</span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={texts.usernamePlaceholder}
                  className={`mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                    lang === "ar" ? "text-right" : "text-left"
                  }`}
                />
              </label>

              {/* Email */}
              <label className="block text-sm font-medium text-slate-700">
                <span className="font-bold">{texts.email}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={texts.emailPlaceholder}
                  className={`mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
                    lang === "ar" ? "text-right" : "text-left"
                  }`}
                />
              </label>

              {/* Phone */}
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <span className="font-bold">{texts.phone}</span>
              </label>
              <PhoneInput
                country={"eg"}
                value={phone}
                onChange={setPhone}
                inputClass="custom-phone-input"
                buttonClass="custom-flag-btn"
                containerClass="custom-phone-container"
                dropdownClass="custom-dropdown"
              />

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  <span className="font-bold">{texts.password}</span>
                </label>
                <div className="relative mt-2">
                  <input
                    type={show ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={texts.passwordPlaceholder}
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
              </div>

              {/* Confirm Password */}
           <label className="block text-sm font-medium text-slate-700 mt-2">
  <span className="font-bold">{texts.cpassword}</span>
</label>
<div className="relative mt-2">
  <input
    type={showCpassword ? "text" : "password"}
    required
    value={cpassword}
    onChange={(e) => setCpassword(e.target.value)}
    placeholder={texts.cpasswordPlaceholder}
    className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 pr-10 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
      lang === "ar" ? "text-right" : "text-left"
    }`}
  />
  <button
    type="button"
    aria-label={showCpassword ? "Hide password" : "Show password"}
    onClick={() => setShowCpassword((s) => !s)}
    className={`absolute top-1/2 -translate-y-1/2 ${
      lang === "ar" ? "left-3" : "right-3"
    } text-black hover:text-slate-700`}
  >
    {showCpassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
  </button>
</div>


              {/* Terms */}
              <div className="mt-2">
                <label className="inline-flex items-start gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  <span>
                    {texts.agree}{" "}
                    <button
                      type="button"
                      onClick={() => (window.location.href = "/terms")}
                      className="text-slate-500 underline font-medium hover:underline"
                    >
                      {texts.terms}
                    </button>{" "}
                    {lang === "en" ? "and" : "و"}{" "}
                    <button
                      type="button"
                      onClick={() => (window.location.href = "/privacy")}
                      className="text-slate-500 underline font-medium hover:underline"
                    >
                      {texts.privacy}
                    </button>
                  </span>
                </label>
              </div>

              {/* Sign Up Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#3B99cc] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1f8ecf] focus:outline-none focus:ring-4 focus:ring-sky-100"
              >
                {loading ? (lang === "en" ? "Loading..." : "جارٍ التحميل...") : texts.signUpBtn}
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="my-4 h-px w-full bg-slate-200" />
                <span className="absolute left-1/2 top-[-0.9rem] -translate-x-1/2 bg-white px-3 text-xs font-medium uppercase tracking-wider text-slate-400">
                  {texts.or}
                </span>
              </div>

              {/* Google Button */}
              <button
                type="button"
                onClick={() => {
                        const googleAuthUrl =`${API_BASE}/auth/google`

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

              {/* Footer line */}
              <p className="text-center text-sm text-slate-600">
                {texts.alreadyAccount}{" "}
                <button onClick={() => navigate("/login")} className="text-black font-bold underline">
                  {texts.login}
                </button>
                <span className="ml-1 text-xl">↗ </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Simple Google "G" logo (SVG) */
function GoogleMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
        d="M44.5 20H24v8.5h11.8c-1.1 2.8-3.6 5.1-6.5 6.2l6.7 5.5C39.5 36.9 42 31.7 42 25c0-1.7-.2-3-0.5-4.5z"
        fill="#1976D2"
      />
    </svg>
  );
}

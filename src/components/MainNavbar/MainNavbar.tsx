/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Globe, Menu, X } from "lucide-react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { toast } from "react-toastify";
import { useLanguage } from "../../context/useLanguage";
import AboutUsCards from "./AboutUsCards";
import ServicesMenu from "./ServicesMenu";

type Props = {
  scrolling?: boolean;
  bgColor?: string;
  linkColor?: string;
};

const MainNavbar: React.FC<Props> = ({ scrolling, bgColor = "transparent" ,linkColor = "#ffffff"}) => {
  const { lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const linkClasses = "cursor-pointer transition block px-3 py-2";
  const activeClasses = "font-extrabold underline underline-offset-4 decoration-2 ";

  const [openServices, setOpenServices] = useState(false);
const servicesDropdownRef = useRef<HTMLDivElement>(null);
const [dropdownOpen, setDropdownOpen] = useState(false);

  const navTexts: Record<string, any> = {
    en: {
      home: "Home",
      AboutUs: "About us",
      OurTeam: "OurTeam",
      CoFounder: "CoFounder",
      Careers: "Careers",
      Services: "Services",
      Resources: "Resources",
      // contact: "Contact Us",
      iCASCO: "iCASCO ",
      account: "Account",
      login: "Login",
      signup: "Sign Up",
      Logout: "Logout",
      BOOKADEMO: "BOOK A DEMO",
    },
    ar: {
      home: "الرئيسية",
      AboutUs: "معلومات عنا ",
      OurTeam: "فريقنا",
      CoFounder: "المؤسس المشارك",
      Careers: "الوظائف",
      Services: "خدمات",
      Resources: "موارد",
      // contact: "تواصل معنا",
      iCASCO: "كاسكو ",
      account: "الحساب",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      Logout: "تسجيل الخروج",
      BOOKADEMO: "حجز موعد ",
    },
  };

  const t = navTexts[lang];
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActiveLink = (path: string, exact: boolean = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300`}
      // style={{ backgroundColor: scrolling ? "#3B99CC" : bgColor }}
       style={{ 
    backgroundColor: scrolling || dropdownOpen ? "#3B99CC" : bgColor 
  }}
    >
      <div className="bg-transparent text-gray-200 w-full">
        <div className="px-10 mt-2 flex items-center justify-between">
          {/* اللوجو */}
          <div className="flex items-center gap-4">
            <Link to="/home">
                <img
      src={scrolling || dropdownOpen ? "/images/logoWhite.png" : "/images/logo (3).png"}
      alt="Logo"
      className="w-32 h-auto object-contain cursor-pointer transition duration-300"
    />
            </Link>
          </div>

          {/* اللينكات للشاشات الكبيرة */}
          <nav className="hidden md:flex items-center gap-4 text-sm"  style={{ color: linkColor }}>
            <NavLink
              to="/home"
              className={`${linkClasses} ${isActiveLink("/home", true) ? activeClasses : ""}`}
            >
              {t.home}
            </NavLink>

{/* About Us Dropdown */}
<div className="relative" ref={dropdownRef}>
  <button
    onClick={() => {
      const newState = !open;
      setOpen(newState);         
      setOpenServices(false);    
      setDropdownOpen(newState); 
    }}
    className={`${linkClasses} flex items-center gap-1 transition ${
      isActiveLink("/about") ||
      isActiveLink("/ourTeam") ||
      isActiveLink("/coFounder")
        ? activeClasses
        : ""
    }`}
  >
    {t.AboutUs}
    <MdOutlineKeyboardArrowDown className="w-5 h-5" />
  </button>
  {open && <AboutUsCards />}
</div>

{/* Services Dropdown */}
<div className="relative" ref={servicesDropdownRef}>
  <button
    onClick={() => {
      const newState = !openServices;
      setOpenServices(newState); 
      setOpen(false);            
      setDropdownOpen(newState);
    }}
    className={`${linkClasses} flex items-center gap-1 transition ${
      isActiveLink("/Services") ||
      isActiveLink("/Services/design") ||
      isActiveLink("/Services/development")
        ? activeClasses
        : ""
    }`}
  >
    {t.Services}
    <MdOutlineKeyboardArrowDown className="w-5 h-5" />
  </button>

  {openServices && <ServicesMenu />}
</div>



            <NavLink
              to="/Resources"
              className={`${linkClasses} ${isActiveLink("/Resources") ? activeClasses : ""}`}
            >
              {t.Resources}
            </NavLink>

            <NavLink
              to="/careers"
              className={`${linkClasses} ${isActiveLink("/careers") ? activeClasses : ""}`}
            >
              {t.Careers}
            </NavLink>

            <NavLink
              to="/iCASCO"
              className={`${linkClasses} ${isActiveLink("/iCASCO") ? activeClasses : ""}`}
            >
              {t.iCASCO}
            </NavLink>
            {/* <NavLink
              to="/contact"
              className={`${linkClasses} ${isActiveLink("/contact") ? activeClasses : ""}`}
            >
              {t.contact}
            </NavLink> */}

            {isLoggedIn && (
              <NavLink
                to="/dashboard"
                className={`${linkClasses} ${isActiveLink("/dashboard") ? activeClasses : ""}`}
              >
                {t.account}
              </NavLink>
            )}
          </nav>

          {/* اليمين: Login / SignUp / زر اللغة */}
          <div className="hidden md:flex justify-end items-center gap-3 p-4"  style={{ color: linkColor }}>
            <button
              className={`transition whitespace-nowrap font-inter shadow-md text-sm px-3 py-2 border rounded-lg hover:bg-gray-100 hover:text-black`}
            >
              {t.BOOKADEMO}
            </button>

            {!isLoggedIn ? (
              <>
                <NavLink
                  to="/login"
                  className="text-sm px-3 py-2 border rounded-lg hover:bg-gray-100 hover:text-black transition whitespace-nowrap"
                >
                  {t.login}
                </NavLink>
                <NavLink
                  to="/signUp"
                  className="text-sm px-3 py-2 border rounded-lg hover:bg-gray-100 hover:text-black transition whitespace-nowrap"
                >
                  {t.signup}
                </NavLink>
              </>
            ) : (
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  setIsLoggedIn(false);
                  setMenuOpen(false);
                  toast("تم تسجيل الخروج");
                }}
                className="text-sm px-3 py-1 border rounded-lg hover:bg-gray-100 hover:text-black transition"
              >
                {t.Logout}
              </button>
            )}

            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="text-sm px-3 py-1 border rounded-lg hover:bg-gray-100 hover:text-black transition flex items-center gap-2"
            >
              <span className="text-lg">{lang === "en" ? "🇪🇬" : "🇺🇸"}</span>
              <Globe />
            </button>
          </div>

          {/* زر الموبايل */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="block md:hidden p-2 rounded-lg hover:bg-gray-700 z-20"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden absolute top-full left-0 w-full bg-white text-[#3B99CC] shadow-md z-10">
              <NavLink
                to="/home"
                onClick={() => setMenuOpen(false)}
                className={`${isActiveLink("/home", true) ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
              >
                {t.home}
              </NavLink>

              <div className="border-b">
                <button
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className={`${isActiveLink("/about") || isActiveLink("/ourTeam") || isActiveLink("/coFounder") ? activeClasses : ""} w-full text-left px-4 py-2 flex justify-between items-center`}
                >
                  {t.AboutUs}
                  <MdOutlineKeyboardArrowDown />
                </button>
                {mobileAboutOpen && (
                  <div className="pl-4">
                    <NavLink
                      to="/about"
                      onClick={() => {
                        setMobileAboutOpen(false);
                        setMenuOpen(false);
                      }}
                      className={`${isActiveLink("/about") ? activeClasses : ""} block px-4 py-2 hover:bg-gray-100`}
                    >
                      {t.AboutUs}
                    </NavLink>
                    <NavLink
                      to="/ourTeam"
                      onClick={() => {
                        setMobileAboutOpen(false);
                        setMenuOpen(false);
                      }}
                      className={`${isActiveLink("/ourTeam") ? activeClasses : ""} block px-4 py-2 hover:bg-gray-100`}
                    >
                      {t.OurTeam}
                    </NavLink>
                    <NavLink
                      to="/coFounder"
                      onClick={() => {
                        setMobileAboutOpen(false);
                        setMenuOpen(false);
                      }}
                      className={`${isActiveLink("/coFounder") ? activeClasses : ""} block px-4 py-2 hover:bg-gray-100`}
                    >
                      {t.CoFounder}
                    </NavLink>
                  </div>
                )}
              </div>

              <NavLink
                to="/Services"
                onClick={() => setMenuOpen(false)}
                className={`${isActiveLink("/Services") ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
              >
                {t.Services}
              </NavLink>
              <NavLink
                to="/Resources"
                onClick={() => setMenuOpen(false)}
                className={`${isActiveLink("/Resources") ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
              >
                {t.Resources}
              </NavLink>
              <NavLink
                to="/careers"
                onClick={() => setMenuOpen(false)}
                className={`${isActiveLink("/careers") ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
              >
                {t.Careers}
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className={`${isActiveLink("/contact") ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
              >
                {t.contact}
              </NavLink>

              {!isLoggedIn ? (
                <>
                  <NavLink
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className={`${isActiveLink("/login") ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
                  >
                    {t.login}
                  </NavLink>
                  <NavLink
                    to="/signUp"
                    onClick={() => setMenuOpen(false)}
                    className={`${isActiveLink("/signUp") ? activeClasses : ""} block px-4 py-2 border-b hover:bg-gray-100`}
                  >
                    {t.signup}
                  </NavLink>
                </>
              ) : (
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    setIsLoggedIn(false);
                    setMenuOpen(false);
                    toast("تم تسجيل الخروج");
                  }}
                  className="w-full text-left px-4 py-2 border-b hover:bg-gray-100"
                >
                  Logout
                </button>
              )}

              <button
                onClick={() => setLang(lang === "en" ? "ar" : "en")}
                className="w-full text-left px-4 py-2 border-b hover:bg-gray-100 flex items-center gap-2"
              >
                <span className="text-lg">{lang === "en" ? "🇪🇬" : "🇺🇸"}</span>
                <Globe />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default MainNavbar;

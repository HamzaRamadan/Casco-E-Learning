import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";

import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/SignUp";
import HomePage from "./components/HomePage/HomePage";
import ForgotPassword from "./pages/ForgotPass/ForgotPassword";
import Verification from "./pages/ForgotPass/Verification";
import ResetPassword from "./pages/ForgotPass/ResetPassword";
import Success from "./pages/ForgotPass/Success";
import Error from "./pages/ForgotPass/Error";
import Dashboard from "./Dashbord/Dashboard";
import Account from "./Dashbord/Account";
import Terms from "./pages/TermsAndPrivacy/terms";
import Privacy from "./pages/TermsAndPrivacy/privacy";
import MyCourses from "./Dashbord/MyCourses";
import Instructors from "./Dashbord/Instructors";
import Messages from "./Dashbord/Messages";
import Certificates from "./Dashbord/Certificates";
import Quizzes from "./Dashbord/Quizzes";
import History from "./Dashbord/History";
import Settings from "./Dashbord/Settings";
import Pagination from "./components/Pagination";

import { LanguageProvider } from "./context/LanguageContext";
import { useLanguage } from "./context/useLanguage";
import Courses from "./pages/Courses/Courses";
import WishlistPage from "./pages/Wishlist/WishlistPage";
import Checkout from "./pages/Wishlist/Checkout";
import CourseDetails from "./pages/Courses/CourseDetails";
import OfferedCourses from "./pages/AboutInstructor/OfferedCourses";
import CorsePlayer from "./pages/CorsePlayer/CorsePlayer";
import AboutInstructors from "./pages/AboutInstructor/AboutInstructors";
import PrivateRoute from "./PrivateRoute";
import About from "./components/AboutPage/About";
import CourseSidebar from "./pages/CorsePlayer/CourseSidebar";
import MainNavbar from "./components/MainNavbar/MainNavbar";
import OurTeamHero from "./components/OurTeam/OurTeamHero";
import CoFounder from "./components/CoFounder/CoFounder";
import TeamGridDetails from "./components/OurTeam/TeachTeams/TeamGridDetails";
import TrainersDetails from "./components/OurTeam/Trainers/TrainersDetails";
import ConsultantsDetails from "./components/OurTeam/Consultants/ConsultantsDetails";
import Training from "./components/TrainingPage/Training";
import Consultation from "./components/Consultation/Consultation";
import ICASCO from "./components/ICASCO/ICASCO";
import Tailored from "./components/Tailored/Tailored";
import Resources from "./components/Resources/Resources";
import ManagementCertification from "./components/Consultation/ManagementCertification";
import PersonalCertification from "./components/Consultation/PersonalCertification";
import LaboratoriesCertifiations from "./components/Consultation/LaboratoriesCertifiations";
import InspectionCertification from "./components/Consultation/InspectionCertification";
import TestingCertification from "./components/Consultation/TestingCertification";
import CertificationScheme from "./components/Consultation/CertificationScheme";
import Careers from "./components/Careers/Careers";

const isLoggedIn = !!localStorage.getItem("token");
function AppRoutes() {
  const { lang } = useLanguage();
  const location = useLocation();

  // هنا الشرط: لو انت مش في "/home" يبان الـ Navbar
  const hideNavbarOn = [
    "/",
    "/home",
    "/ourTeam",
    "/coFounder",
    "/teamGridDetails",
    "/TrainersDetails",
    "/consultantsDetails",
    "/online",
    "/consultation",
    "/ManagementCertification",
    "/PersonalCertification",
    "/LaboratoriesCertifiations",
    "/InspectionCertification",
    "/TestingCertification",
    "/CertificationScheme",
    "/iCASCO",
    "/tailored",
    "/Resources",
    "/careers",
    "/login",
    "/signUp"
  ];

  return (
    <>
      {!hideNavbarOn.includes(location.pathname) && <MainNavbar />}
      <div
        className={`flex-grow flex flex-col ${
          lang === "ar" ? "font-arabic" : ""
        }`}
      >
        <main className="flex-grow flex items-center justify-center p-6">
          <Routes>
            <Route element={<MainNavbar scrolling={false} />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/ourTeam" element={<OurTeamHero />} />
            <Route path="/teamGridDetails" element={<TeamGridDetails />} />
            <Route path="/TrainersDetails" element={<TrainersDetails />} />
            <Route
              path="/consultantsDetails"
              element={<ConsultantsDetails />}
            />
            <Route path="/coFounder" element={<CoFounder />} />
            <Route path="/online" element={<Training />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route
              path="/ManagementCertification"
              element={<ManagementCertification />}
            />
            <Route
              path="/PersonalCertification"
              element={<PersonalCertification />}
            />
            <Route
              path="/LaboratoriesCertifiations"
              element={<LaboratoriesCertifiations />}
            />
            <Route
              path="/InspectionCertification"
              element={<InspectionCertification />}
            />
            <Route
              path="/TestingCertification"
              element={<TestingCertification />}
            />
            <Route
              path="/CertificationScheme"
              element={<CertificationScheme />}
            />
            <Route path="/iCASCO" element={<ICASCO />} />
            <Route path="/tailored" element={<Tailored />} />
            <Route path="/Resources" element={<Resources />} />
            <Route path="/careers" element={<Careers />} />

            <Route path="/OfferedCourses" element={<OfferedCourses />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login lang={lang} />} />
            <Route path="/signUp" element={<Register lang={lang} />} />
            <Route path="/forgot" element={<ForgotPassword lang={lang} />} />
            <Route
              path="/verification"
              element={<Verification lang={lang} />}
            />
            <Route
              path="/resetPassword"
              element={<ResetPassword lang={lang} />}
            />
            <Route path="/success" element={<Success lang={lang} />} />
            <Route path="/error" element={<Error lang={lang} />} />
            <Route path="/terms" element={<Terms lang={lang} />} />
            <Route path="/privacy" element={<Privacy lang={lang} />} />
            <Route path="/pagination" element={<Pagination />} />
            <Route path="/account" element={<Account />} />
            {/* <Route path="/dashboard" element={<Dashboard />} /> */}
            <Route element={<PrivateRoute isLoggedIn={isLoggedIn} />}>
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>

            <Route path="/myCourses" element={<MyCourses />} />
            {/* <Route path="/corsePlayer" element={<CorsePlayer />} /> */}
            <Route path="/corsePlayer/:id" element={<CorsePlayer />} />
            <Route path="/CourseSidebar/:id" element={<CourseSidebar />} />

            <Route path="/instructors" element={<Instructors />} />
            <Route path="/aboutInstructors" element={<AboutInstructors />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/details" element={<CourseDetails />} />
            <Route path="/details/:id" element={<CourseDetails />} />
            <Route path="/courses" element={<Courses />} />


          </Routes>
        </main>
        <Footer lang={lang} />
      </div>
    </>
  );
}

function AppWithDir() {
  const { lang } = useLanguage();

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }, [lang]);

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`min-h-screen flex flex-col bg-gray-100 overflow-x-hidden ${
        lang === "ar" ? "font-arabic" : ""
      }`}
    >
      <ToastContainer position="top-right" autoClose={3000} />
      <AppRoutes />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppWithDir />
      </Router>
    </LanguageProvider>
  );
}

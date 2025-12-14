/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState, useContext } from "react";
import {
  MapPin,
  Clock,
  Calendar,
  Globe,
  CheckCircle,
  ArrowRight,
  BrickWallShield,
  CalendarPlus2,
  Copy,
  FileText,
  Trophy,
  Layers,
  Heart,
  Users,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { API_BASE } from "../../context/utils";
import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import EnrollmentType from "./Enrollment";
import { LanguageContext } from "../../context/LanguageContext"; // ✅

interface Course {
  location: any;
  fees: string;
  id: number;
  name: string;
  image: string;
  duration: string;
  startDate: string;
  endDate: string;
  language: string;
  level: string;
  delegatesEnrolled?: number;
  overview: string;
  objectives?: string[];
  outcomes?: string;
  agenda?: Record<string, string>;
  examination?: string;
  accreditation?: string;
  paymentMethods?: string[];
  includes?: string[];
  instructor?: {
    id: number;
    username: string;
    email: string;
  };
}

const CourseDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const { lang } = useContext(LanguageContext)!; // ✅

  // ✅ Translations
  const translations = {
    en: {
      loading: "Loading course...",
      overview: "Course Overview",
      objectives: "Objectives",
      outcome: "Course Outcome",
      agenda: "Course Agenda",
      exam: "Examination",
      location: "Location",
      duration: "Course Duration",
      startDate: "Start Date",
      endDate: "End Date",
      level: " Course Level ",
      delegates: "Delegates Enrolled",
      accreditation: "Accreditation",
      language: "Language",
      includes: "This course includes:",
      addToCart: "Add To Cart",
      enrollNow: "Enroll Now",
      apply: "Apply",
      share: "Share this course:",
      addToCalendar: "Add to Calendar",
    },
    ar: {
      loading: "جارٍ تحميل الكورس...",
      overview: "نظرة عامة على الكورس",
      objectives: "الأهداف",
      outcome: "نتائج الكورس",
      agenda: "جدول الكورس",
      exam: "الامتحان",
      location: "المكان",
      duration: "مدة الكورس",
      startDate: "تاريخ البداية",
      endDate: "تاريخ النهاية",
      level: " مستوى اكورس",
      delegates: "المتدربين المسجلين",
      accreditation: "الاعتماد",
      language: "اللغة",
      includes: "هذا الكورس يشمل:",
      addToCart: "أضف إلى السلة",
      enrollNow: "سجل الآن",
      apply: "تطبيق",
      share: "شارك هذا الكورس:",
      addToCalendar: "أضف إلى التقويم",
    },
  };

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`${API_BASE}/courses/${id}?lang=${lang}`); // ✅ اللغة
        const json = await res.json();
        setCourse(json.data);
      } catch (error) {
        console.error("Error fetching course:", error);
      }
    };

    if (id) fetchCourse();
  }, [id, lang]); // ✅ يعمل re-fetch لما اللغة تتغير

  const addToGoogleCalendar = () => {
    if (!course) return;

    const title = encodeURIComponent(course.name);
    const details = encodeURIComponent(
      `${translations[lang].overview}:\n${course.overview || "N/A"}\n\n` +
        `${translations[lang].outcome}:\n${course.outcomes || "N/A"}\n\n` +
        `${translations[lang].agenda}:\n${
          course.agenda
            ? Object.entries(course.agenda)
                .map(([day, topic]) => `${day}: ${topic}`)
                .join("\n")
            : "N/A"
        }\n\n` +
        `${translations[lang].exam}:\n${course.examination || "N/A"}`
    );

    const location = encodeURIComponent(
      course?.location?.join(", ") || "Online"
    );
    const courseStart = new Date(course.startDate);
    const courseEnd = new Date(course.endDate);

    const formatDate = (date: Date) =>
      date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const startDate = formatDate(courseStart);
    const endDate = formatDate(courseEnd);

    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}&sf=true&output=xml`;

    window.open(url, "_blank");
  };

  if (!course) {
    return <p className="text-center py-10">{translations[lang].loading}</p>;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="mx-auto p-6 -mt-10 bg-[#E7F3F9] w-screen h-52 flex flex-col items-center justify-center text-black bg-cover bg-center">
        <h1 className="text-2xl font-bold mb-2 text-[#1D2026]">
          {course.name}
        </h1>
        <p className="text-[#4E5566] ml-10">{course.overview}</p>
      </div>

      <div className="bg-white min-h-screen p-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Image */}
            <img
              src={course.image}
              alt={course.name}
              className="w-full rounded-lg object-cover"
            />

            {/* Course Overview */}
            <div>
              <h2 className="text-lg font-semibold text-[#1D2026] mb-2">
                {translations[lang].overview}
              </h2>
              <p className="text-[#4E5566] text-sm leading-relaxed">
                {course.overview ||
                  "This lesson provides an overview of the course."}
              </p>
            </div>

            {/* Objectives */}
            <div className="bg-[#E7F3F9] p-4 rounded-lg space-y-3">
              <h3 className="font-semibold text-[#1D2026] mb-2">
                {translations[lang].objectives}
              </h3>
              {(
                course.objectives || ["Learn fundamentals", "Hands-on practice"]
              ).map((obj, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className="text-[#3B99CC] w-5 h-5" />
                  <span className="text-sm text-[#1D2026]">{obj}</span>
                </div>
              ))}
            </div>

            {/* Course Outcome */}
            <div>
              <h3 className="font-semibold text-[#1D2026] mb-2">
                {translations[lang].outcome}
              </h3>
              <ul className="space-y-2 text-sm text-[#1D2026]">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#3B99CC]" />
                  {course.outcomes || "Understand the key principles."}
                </li>
              </ul>
            </div>

            {/* Agenda */}
            <div>
              <h2 className="text-lg font-semibold mb-2">
                {translations[lang].agenda}
              </h2>
              <ul className="space-y-1 text-sm text-gray-700">
                {course.agenda
                  ? Object.entries(course.agenda).map(([day, topic]) => (
                      <li key={day}>
                        <span className="font-medium">{day}:</span> {topic}
                      </li>
                    ))
                  : ["Day 1: Intro", "Day 2: Workshop"].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
              </ul>
            </div>

            {/* Examination */}
            <div>
              <h2 className="text-lg font-semibold mb-2">
                {translations[lang].exam}
              </h2>
              <p className="text-sm text-gray-700">
                {course.examination ||
                  "At the end of the course, participants will take a written and practical examination."}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex justify-center lg:block">
            <div className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between w-full">
                {/* الخصم */}
                <div className="w-[100px] h-[35px] flex items-center justify-center bg-[#3B99CC1F] font-inter font-medium text-[16px] text-[#3B99CC] leading-[100%] uppercase rounded -ml-2">
                  56% OFF
                </div>

                {/* القلب */}
                <div className="flex items-center justify-center border-[#ACACAC] rounded">
                  <Heart className="w-8 h-8 text-[#ACACAC]" />
                </div>
              </div>

              {/* Price */}
              <div>
                <span className="text-[#1D2026] font-inter text-2xl">
                  ${course.fees || "500"}
                </span>
              </div>

              {/* Info List */}
              <div className="space-y-3 border-t-2 text-sm text-[#4E5566] mt-4">
                {/* Location */}
                <div className="flex items-center justify-between mt-6 text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].location}</span>
                  </div>
                  <span>{course?.location?.join(", ") || "Online"}</span>
                </div>

                {/* Duration */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].duration}</span>
                  </div>
                  <span>{course.duration}</span>
                </div>

                {/* Start Date */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].startDate}</span>
                  </div>
                  <span>{new Date(course.startDate).toLocaleDateString()}</span>
                </div>

                {/* End Date */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].endDate}</span>
                  </div>
                  <span>{new Date(course.endDate).toLocaleDateString()}</span>
                </div>

                {/* course level */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <ChartNoAxesColumnIncreasing className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].level}</span>
                  </div>
                  <span>{course.level}</span>
                </div>

                {/* Delegates Enrolled */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].delegates}</span>
                  </div>
                  <span>{course.delegatesEnrolled ?? 0}</span>
                </div>

                {/* Accreditation */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <BrickWallShield className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].accreditation}</span>
                  </div>
                  <span>{course.accreditation || "HB Institute"}</span>
                </div>

                {/* Language */}
                <div className="flex items-center justify-between text-[#1D2026] font-inter">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#A1A5B2]" />
                    <span>{translations[lang].language}</span>
                  </div>
                  <span>{course.language}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-4">
                <div className="space-y-3 border-t-2 text-sm text-[#4E5566] mt-4"></div>
                <button className="w-full bg-[#3B99CC] text-white py-4 font-semibold">
                  {translations[lang].addToCart}
                </button>

                <button
                  onClick={() => setShowEnrollModal(true)}
                  className="w-full bg-[#E7F3F9] text-[#3B99CC] py-4 font-semibold"
                >
                  {translations[lang].enrollNow}
                </button>
              </div>

              {/* Coupon */}
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  className="w-full border font-bold rounded-lg p-4 pr-20 text-sm placeholder-[#8C94A3]"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#3B99CC] text-white px-4 py-1 rounded-full text-sm ">
                  {translations[lang].apply}
                </button>
              </div>

              {/* Includes */}
              <div className="space-y-2">
                <h4 className="font-semibold  text-sm text-[#1D2026] ">
                  {translations[lang].includes}
                </h4>
                <ul className="space-y-1 text-sm text-[#4E5566]">
                  <li className="flex items-center gap-2 pt-2">
                    <Clock className="w-5 h-5 text-[#3B99CC]" />
                    Lifetime access
                  </li>
                  <li className="flex items-center gap-2 pt-2">
                    <FileText className="w-5 h-5 text-[#3B99CC]" />
                    Free exercises file & downloadable resources
                  </li>
                  <li className="flex items-center gap-2 pt-2">
                    <Trophy className="w-5 h-5 text-[#3B99CC]" />
                    Shareable certificate of completion
                  </li>
                  <li className="flex items-center gap-2 pt-2">
                    <Layers className="w-5 h-5 text-[#3B99CC]" />
                    100% online course
                  </li>
                </ul>
              </div>

              {/* Share */}
              <div>
                <h4 className="font-semibold  text-sm text-[#1D2026]  mb-2">
                  {translations[lang].share}
                </h4>
                <div className="flex gap-3 text-gray-500 text-sm">
                  <button className="flex items-center gap-2 bg-[#F5F7FA] text-[#4E5566] px-3 py-1.5 rounded-lg transition-colors">
                    <Copy size={18} />
                    <span>Copy link</span>
                  </button>
                  <button className="flex items-center justify-center bg-[#F5F7FA] text-[#4E5566] px-2 py-1.5 rounded transition-colors">
                    <FaFacebookF className="w-5 h-5" />
                  </button>
                  <button className="flex items-center justify-center bg-[#F5F7FA] text-[#4E5566] px-2 py-1.5 rounded transition-colors">
                    <FaTwitter className="w-5 h-5" />
                  </button>
                  <button className="flex items-center justify-center bg-[#F5F7FA] text-[#4E5566] px-2 py-1.5 rounded transition-colors">
                    <CiMail className="w-5 h-5" />
                  </button>
                  <button className="flex items-center justify-center bg-[#F5F7FA] text-[#4E5566] px-2 py-1.5 rounded transition-colors">
                    <FaWhatsapp className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border mt-3 p-2">
              <button
                onClick={addToGoogleCalendar}
                className="w-full   py-2 mt-2 flex items-center font-inter justify-center gap-2 text-[#4E5566] bg-[#F5F7FA]  "
              >
                <CalendarPlus2 />
                {translations[lang].addToCalendar}
              </button>
            </div>
          </div>
        </div>

        {showEnrollModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="relative">
              <EnrollmentType courseId={course.id} 
  onClose={() => setShowEnrollModal(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetails;

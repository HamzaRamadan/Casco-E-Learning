/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import OfferedCourse from "./OfferedCourses";
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ جديد
import { IoNavigate } from "react-icons/io5";

const AboutInstructors: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"about" | "courses">("about");
  const navigate = useNavigate(); // ✅ جديد

  // ✅ بيانات الشخص (افتراضية دلوقتي)
  const person = {
    id: 1,
    name: "Hamza Ramadan ",
    username: "@Jane156",
    title: "UI UX Designer",
    image: "../../public/images/me.jpeg",
  };

  // ✅ الدالة اللي تنقل للشات
  const handleSendMessage = (person: any) => {
    navigate("/messages", { state: { user: person } });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="relative mx-auto p-6 -mt-6 bg-[#E7F3F9] w-screen h-44 flex items-center justify-center text-black bg-cover bg-center">
        {/* Profile Image */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-24">
          <img
            src="../../public/images/me.jpeg"
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-white shadow-md"
          />
        </div>

        {/* Buttons in top right */}
        <div className="absolute right-14 top-48 flex gap-2">
          <button
            onClick={() => handleSendMessage(person)} // ✅ مربوط بالدالة
            className="bg-[#3B99CC] text-white px-10 py-2 rounded-full text-sm shadow-sm flex items-center gap-2"
          >
            <IoNavigate className="w-5 h-5"/>
            Message
          </button>

          <button className="border px-2 py-2 rounded-full text-sm text-[#747474]">
            <Mail />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="mt-12 text-center px-4">
        <h1 className="text-lg font-semibold text-[#262626]">Hamza Ramadan </h1>
        <p className="text-[#3B99CC]">@Jane156</p>
        <p className="text-sm text-[#262626] mt-1">UI UX Designer</p>
      </div>

      {/* Tabs */}
      <div className="mt-8 p-4 bg-[#F7F7F7] border-b flex justify-start gap-14  text-sm font-medium">
        <button
          onClick={() => setActiveTab("about")}
          className={`pb-2 ml-20 relative ${
            activeTab === "about" ? "text-[#4C4C4D]" : "text-[#4C4C4D]"
          }`}
        >
          About
          {activeTab === "about" && (
            <span
              style={{
                width: "80px",
                height: "3px",
                borderRadius: "5px",
                transform: "translateX(-50%) rotate(0deg)",
                opacity: 1,
                top: "150%",
                left: "50%",
              }}
              className="absolute bg-[#3B99CC]"
            ></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("courses")}
          className={`pb-2 relative ${
            activeTab === "courses" ? "text-[#4C4C4D]" : "text-[#4C4C4D]"
          }`}
        >
          Offered Courses
          {activeTab === "courses" && (
            <span
              style={{
                width: "130px",
                height: "3px",
                borderRadius: "5px",
                transform: "translateX(-50%) rotate(0deg)",
                opacity: 1,
                top: "150%",
                left: "50%",
              }}
              className="absolute bg-[#3B99CC]"
            ></span>
          )}
        </button>
      </div>

      {/* Content Section */}
      <div className="w-[90%] m-auto mt-6 text-sm text-gray-700 ">
        {activeTab === "about" ? (
          <>
            <h2 className="font-inter font-semibold mb-3 text-[#1D2026]">
              About
            </h2>
            <p className="leading-relaxed text-[#4C4C4D] mb-6">
              Welcome back, Ready to continue your learning journey! Welcome
              back, Ready to continue your learning journey! Welcome back, Ready
              to continue your learning <br/> journey! Welcome back, Ready to continue
              your learning journey!
            </p>

            {/* Details */}
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#4C4C4D] rounded-full"></span>
                <span className="font-semibold text-[#4C4C4D]">
                  Years of Experience
                </span>
                <span className="ml-1  font-semibold text-[#8C94A3]">
                  10 years
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#4C4C4D] rounded-full"></span>
                <span className="font-semibold text-[#4C4C4D]">
                  Certification
                </span>
                <span className="ml-1  font-semibold text-[#8C94A3]">
                  Google UX Design, Adobe Certified Expert
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#4C4C4D] rounded-full"></span>
                <span className="font-semibold text-[#4C4C4D]">Languages</span>
                <span className="ml-1  font-semibold text-[#8C94A3]">
                  Arabic, English
                </span>
              </li>
            </ul>
          </>
        ) : (
          <>
            <OfferedCourse />
          </>
        )}
      </div>
    </div>
  );
};

export default AboutInstructors;

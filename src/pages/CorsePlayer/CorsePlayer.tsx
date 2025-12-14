

import {
  PlayCircle,
  Globe,

} from "lucide-react";
import { BsInfoLg } from "react-icons/bs";
import { PiFilePdfThin } from "react-icons/pi";
import CourseSidebar from "./CourseSidebar";

export default function CoursePage() {
  const totalLectures = 27;


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="mx-auto p-6 -mt-5 bg-white w-screen h-28">
        <div className="w-[80%] m-auto">
          <a href="#" className="text-sm text-[#3E99C7]">
            ← Back to Dashboard
          </a>
          <h1 className="font-semibold mb-4 text-[#262626]">
            Lecture 1: Introduction to Quality Management Systems
          </h1>
        </div>
      </div>

      {/* Page Content */}
      <div className="w-[85%] m-auto flex flex-col lg:flex-row gap-6">
        {/* Left Content */}
        <div className="w-full lg:w-3/4 p-6 lg:p-10">
          {/* Course Header Image */}
          <div className="relative w-full h-64 lg:h-80 -mt-10 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80"
              alt="Course Preview"
              className="w-full h-full object-content"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="w-20 h-20 text-white drop-shadow-xl" />
            </div>
          </div>

          <div className="mt-3 text-sm text-[#696984] flex gap-6 items-center">
            <div className="flex items-center gap-1">
              <BsInfoLg className="w-4 h-4 text-[#696984]" />
              <span>Last updated January 2025</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4 text-[#696984]" />
              <span>Arabic</span>
            </div>
          </div>

          {/* Overview */}
          <h2 className="mt-6  font-semibold text-[#1D2026]">Overview</h2>
          <p className="mt-2 text-[#252641] leading-relaxed">
            This lesson provides an overview of ISO 9001:2015 and explains the
            importance of quality management in organizations.
          </p>

          {/* By the Numbers */}
          <h3 className="mt-6  font-semibold text-[#1D2026]">By the Numbers</h3>
          <ul className="mt-3 space-y-2 text-[#252641]">
            <li>• <b>Skill Level:</b> Beginner</li>
            <li>• <b>Students Enrolled:</b> 3,266</li>
            <li>• <b>Course Language:</b> Arabic</li>
            <li>• <b>Captions:</b> Available</li>
            <li>• <b>Lectures:</b> {totalLectures}</li>
            <li>• <b>Total Video Duration:</b> 2.5 hours</li>
          </ul>

          {/* Certificate */}
          <h3 className="mt-6  font-semibold text-[#1D2026]">Certificates</h3>
          <p className="text-[#252641] mb-3">
            Get a CASCO-accredited certificate upon successful completion.
          </p>
          <button className="px-4 py-2 rounded-lg bg-[#3B99CC17] text-[#3B99CC63] border shadow-sm flex items-center gap-2">
            <PiFilePdfThin />
            Certificates
          </button>

          {/* Tutor */}
          <h3 className="mt-8  font-semibold text-[#1D2026]">
            Course tutors (02)
          </h3>
          <div className="mt-4 flex gap-4 p-4 bg-white shadow rounded-xl">
            <img
              src="../../public/images/me.jpeg"
              alt="Tutor"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-[#1D2026]">Hamza Ramadan</h4>
              <p className="text-sm font-inter text-[#6E7485]">
                Web Designer & Tech-Selling Instructor
              </p>
            </div>
          </div>
        </div>

        {/* Right Content (Sidebar) */}
        <CourseSidebar  />
      </div>
    </div>
  );
}

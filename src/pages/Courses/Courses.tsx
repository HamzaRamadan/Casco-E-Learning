/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid";
import {
  Briefcase,
  Camera,
  Cpu,
  DollarSign,
  Handshake,
  HeartPulse,
  Megaphone,
  Music,
  Palette,
  SlidersHorizontal,
  Smile,
  User,
} from "lucide-react";
import FilterSection from "./FilterSection";
import { ChevronDown, ChevronUp } from "lucide-react";

import "react-toastify/dist/ReactToastify.css";
import CoursesList from "./CoursesList";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

type SectionKey =
  | "CATEGORY"
  | "DEVELOPMENT"
  | "TOOLS"
  | "BUSINESS"
  | "DESIGN"
  | "MARKETING"
  | "FINANCE"
  | "ITSOFTWARE"
  | "OFFICE"
  | "PERSONAL"
  | "LIFESTYLE"
  | "PHOTO"
  | "MUSIC"
  | "HEALTH"
  | "COURSELEVEL"
  | "PRICE"
  | "DURATION";

const CoursesPage: React.FC = () => {
 
  // بيانات الأقسام
  const development = [
    { name: "Development", count: 574 },
    { name: "Web development", count: 574 },
    { name: "Data Science", count: 568 },
    { name: "Mobile Development", count: 1345 },
    { name: "Software Testing", count: 317 },
    { name: "Software Engineering", count: 31 },
    { name: "Software Development Tools", count: 558 },
    { name: "No-Code Development", count: 37 },
  ];

  const BUSINESS = [{ name: "Business Management", count: 574 }];

  const tools = [
    { name: "HTML 5", count: 1345 },
    { name: "CSS 3", count: 12786 },
    { name: "React", count: 1345 },
    { name: "Node.js", count: 1345 },
  ];

  const finance = [
    { name: "Finance Fundamentals", count: 820 },
    { name: "Accounting Basics", count: 640 },
    { name: "Investment Banking", count: 430 },
  ];

  const itSoftware = [
    { name: "IT Fundamentals", count: 980 },
    { name: "Network & Security", count: 1120 },
    { name: "Software Tools", count: 765 },
  ];

  const officeProductivity = [
    { name: "Microsoft Office", count: 1340 },
    { name: "Google Workspace", count: 920 },
    { name: "Productivity Tools", count: 740 },
  ];

  const personalDevelopment = [
    { name: "Leadership", count: 880 },
    { name: "Time Management", count: 1020 },
    { name: "Career Development", count: 650 },
  ];
  const design = [
    { name: "UI/UX Design", count: 880 },
    { name: "Graphic Design", count: 1450 },
    { name: "3D Design", count: 624 },
  ];

  const marketing = [
    { name: "Digital Marketing", count: 1024 },
    { name: "SEO", count: 890 },
    { name: "Content Marketing", count: 678 },
  ];

  const lifestyle = [
    { name: "Arts & Crafts", count: 740 },
    { name: "Beauty & Makeup", count: 820 },
    { name: "Travel & Hobbies", count: 560 },
  ];

  const photography = [
    { name: "Photography Basics", count: 960 },
    { name: "Video Editing", count: 1240 },
    { name: "Filmmaking", count: 710 },
  ];

  const music = [
    { name: "Music Fundamentals", count: 870 },
    { name: "Instruments", count: 1020 },
    { name: "Music Production", count: 680 },
  ];

  const healthFitness = [
    { name: "Yoga", count: 940 },
    { name: "Nutrition", count: 1180 },
    { name: "Strength Training", count: 890 },
  ];
  const courseLevels = [
    { name: "All Level", count: 1345 },
    { name: "Beginner", count: 1345 },
    { name: "Intermediate", count: 1345 },
    { name: "Expert", count: 1345 },
  ];

  const durations = [
    { name: "6-12 Months", count: 1345 },
    { name: "3-6 Months", count: 1345 },
    { name: "1-3 Months", count: 1345 },
    { name: "1-4 Weeks", count: 1345 },
    { name: "1-7 Days", count: 1345 },
  ];

  // حالة الفتح/القفل
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(
    {
      CATEGORY: true,
      DEVELOPMENT: false,
      TOOLS: true,
      BUSINESS: false,
      DESIGN: false,
      MARKETING: false,
      FINANCE: false,
      ITSOFTWARE: false,
      OFFICE: false,
      PERSONAL: false,
      LIFESTYLE: false,
      PHOTO: false,
      MUSIC: false,
      HEALTH: false,
      COURSELEVEL: true,
      PRICE: true,
      DURATION: true,
    }
  );

  
  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // const [likedCourses, setLikedCourses] = useState<{ [key: number]: boolean }>(
  //   {}
  // );
  // const toggleLike = (id: number) => {
  //   setLikedCourses((prev) => ({
  //     ...prev,
  //     [id]: !prev[id],
  //   }));
  // };


  // Selected filters
  const [selectedDevelopment, setSelectedDevelopment] = useState<string[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<string[]>([]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedFinance, setSelectedFinance] = useState<string[]>([]);
  const [selectedItSoftware, setSelectedItSoftware] = useState<string[]>([]);
  const [selectedOffice, setSelectedOffice] = useState<string[]>([]);
  const [selectedPersonal, setSelectedPersonal] = useState<string[]>([]);
  const [selectedDesign, setSelectedDesign] = useState<string[]>([]);
  const [selectedMarketing, setSelectedMarketing] = useState<string[]>([]);
  const [selectedLifestyle, setSelectedLifestyle] = useState<string[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<string[]>([]);
  const [selectedMusic, setSelectedMusic] = useState<string[]>([]);
  const [selectedHealth, setSelectedHealth] = useState<string[]>([]);
  const [selectedCourseLevel, setSelectedCourseLevel] = useState<string[]>([]);
  const [selectedDuration, setSelectedDuration] = useState<string[]>([]);

  const handleChange = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    name: string
  ) => {
    setter((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };
  const [isOpen, setIsOpen] = useState(true);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const { lang } = useContext(LanguageContext)!;
const translations = {
  en: {
    courses: "Courses",
    discover: "Discover the Best Courses to Develop Your Skills",
    category: "CATEGORY",
    price: "PRICE",
    results: 'results found for “ui/ux design”',
  },
  ar: {
    courses: "الكورسات",
    discover: "اكتشف أفضل الكورسات لتطوير مهاراتك",
    category: "التصنيفات",
    price: "السعر",
    results: 'نتائج تم العثور عليها لـ  “ui/ux design”',
  },
};

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div
        className="w-screen h-60 -mt-5 flex items-center justify-center text-white bg-cover bg-center"
        style={{
          backgroundImage: `url('https://picsum.photos/seed/6/600/400')`,
        }}
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">
  {translations[lang].courses}
</h1>
<p className="text-lg">
  {translations[lang].discover}
</p>

        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 py-10 flex gap-8 bg-white">
        {/* Sidebar */}
        <div className="w-full max-w-xs px-4">
          <h2 className="text-sm text-[#1D2026] mb-4 ml-5">
  <span className="font-bold text-[#1D2026]">3,145,684 </span>
  {translations[lang].results}
</h2>


          <div className="border border-gray-200 rounded-md p-4 bg-white space-y-4">
            {/* CATEGORY */}
            <div>
              <div
                className="flex justify-between items-center cursor-pointer p-3 border-b"
                onClick={() => toggleSection("CATEGORY")}
              >
                <h3 className="font-semibold text-sm text-[#1D2026]">
                  CATEGORY
                </h3>
                {openSections.CATEGORY ? (
                  <ChevronUpIcon className="h-5 w-5 text-[#1D2026]" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5 text-[#1D2026]" />
                )}
              </div>

              {openSections.CATEGORY && (
                <div className="ml-3 mt-2 space-y-3">
                  {/* DEVELOPMENT */}
                  <FilterSection
                    title="DEVELOPMENT"
                    icon={
                      <SlidersHorizontal size={16} className="text-[#8C94A3]" />
                    }
                    items={development}
                    isOpen={openSections.DEVELOPMENT}
                    onToggle={() => toggleSection("DEVELOPMENT")}
                    selected={selectedDevelopment}
                    onChange={(name) =>
                      handleChange(setSelectedDevelopment, name)
                    }
                  />

                  {/* BUSINESS */}
                  <FilterSection
                    title="BUSINESS"
                    icon={<Handshake size={16} className="text-[#8C94A3]" />}
                    items={BUSINESS}
                    isOpen={openSections.BUSINESS}
                    onToggle={() => toggleSection("BUSINESS")}
                    selected={selectedBusiness}
                    onChange={(name) => handleChange(setSelectedBusiness, name)}
                  />

                  {/* FINANCE & ACCOUNTING */}
                  <FilterSection
                    title="FINANCE & ACCOUNTING"
                    icon={<DollarSign size={16} className="text-[#8C94A3]" />} // تقدر تختار أي أيقونة من lucide-react
                    items={finance}
                    isOpen={openSections.FINANCE}
                    onToggle={() => toggleSection("FINANCE")}
                    selected={selectedFinance}
                    onChange={(name) => handleChange(setSelectedFinance, name)}
                  />

                  {/* IT & SOFTWARE */}
                  <FilterSection
                    title="IT & SOFTWARE"
                    icon={<Cpu size={16} className="text-[#8C94A3]" />}
                    items={itSoftware}
                    isOpen={openSections.ITSOFTWARE}
                    onToggle={() => toggleSection("ITSOFTWARE")}
                    selected={selectedItSoftware}
                    onChange={(name) =>
                      handleChange(setSelectedItSoftware, name)
                    }
                  />

                  {/* OFFICE PRODUCTIVITY */}
                  <FilterSection
                    title="OFFICE PRODUCTIVITY"
                    icon={<Briefcase size={16} className="text-[#8C94A3]" />}
                    items={officeProductivity}
                    isOpen={openSections.OFFICE}
                    onToggle={() => toggleSection("OFFICE")}
                    selected={selectedOffice}
                    onChange={(name) => handleChange(setSelectedOffice, name)}
                  />

                  {/* PERSONAL DEVELOPMENT */}
                  <FilterSection
                    title="PERSONAL DEVELOPMENT"
                    icon={<User size={16} className="text-[#8C94A3]" />}
                    items={personalDevelopment}
                    isOpen={openSections.PERSONAL}
                    onToggle={() => toggleSection("PERSONAL")}
                    selected={selectedPersonal}
                    onChange={(name) => handleChange(setSelectedPersonal, name)}
                  />

                  {/* DESIGN */}
                  <FilterSection
                    title="DESIGN"
                    icon={<Palette size={16} className="text-[#8C94A3]" />}
                    items={design}
                    isOpen={openSections.DESIGN}
                    onToggle={() => toggleSection("DESIGN")}
                    selected={selectedDesign}
                    onChange={(name) => handleChange(setSelectedDesign, name)}
                  />

                  {/* MARKETING */}
                  <FilterSection
                    title="MARKETING"
                    icon={<Megaphone size={16} className="text-[#8C94A3]" />}
                    items={marketing}
                    isOpen={openSections.MARKETING}
                    onToggle={() => toggleSection("MARKETING")}
                    selected={selectedMarketing}
                    onChange={(name) =>
                      handleChange(setSelectedMarketing, name)
                    }
                  />
                  {/* LIFESTYLE */}
                  <FilterSection
                    title="LIFESTYLE"
                    icon={<Smile size={16} className="text-[#8C94A3]" />}
                    items={lifestyle}
                    isOpen={openSections.LIFESTYLE}
                    onToggle={() => toggleSection("LIFESTYLE")}
                    selected={selectedLifestyle}
                    onChange={(name) =>
                      handleChange(setSelectedLifestyle, name)
                    }
                  />

                  {/* PHOTOGRAPHY & VIDEO */}
                  <FilterSection
                    title="PHOTOGRAPHY & VIDEO"
                    icon={<Camera size={16} className="text-[#8C94A3]" />}
                    items={photography}
                    isOpen={openSections.PHOTO}
                    onToggle={() => toggleSection("PHOTO")}
                    selected={selectedPhoto}
                    onChange={(name) => handleChange(setSelectedPhoto, name)}
                  />

                  {/* MUSIC */}
                  <FilterSection
                    title="MUSIC"
                    icon={<Music size={16} className="text-[#8C94A3]" />}
                    items={music}
                    isOpen={openSections.MUSIC}
                    onToggle={() => toggleSection("MUSIC")}
                    selected={selectedMusic}
                    onChange={(name) => handleChange(setSelectedMusic, name)}
                  />

                  {/* HEALTH & FITNESS */}
                  <FilterSection
                    title="HEALTH & FITNESS"
                    icon={<HeartPulse size={16} className="text-[#8C94A3]" />}
                    items={healthFitness}
                    isOpen={openSections.HEALTH}
                    onToggle={() => toggleSection("HEALTH")}
                    selected={selectedHealth}
                    onChange={(name) => handleChange(setSelectedHealth, name)}
                  />
                </div>
              )}
            </div>
          </div>

          {/* TOOLS Card */}
          <div className="border border-gray-200 rounded-md p-4 bg-white space-y-4 mt-4">
            <FilterSection
              title="TOOLS"
              items={tools}
              isOpen={openSections.TOOLS}
              onToggle={() => toggleSection("TOOLS")}
              selected={selectedTools}
              onChange={(name) => handleChange(setSelectedTools, name)}
            />
          </div>

          <div className="border border-gray-200 rounded-md p-4 bg-white space-y-4 mt-4">
            <FilterSection
              title="COURSE LEVEL"
              items={courseLevels}
              isOpen={openSections.COURSELEVEL}
              onToggle={() => toggleSection("COURSELEVEL")}
              selected={selectedCourseLevel}
              onChange={(name) => handleChange(setSelectedCourseLevel, name)}
            />
          </div>

          <div className="">
            {/* PRICE Section */}
            <div className="border border-gray-200 rounded-md p-4 bg-white space-y-4 mt-4">
              {/* Header */}
              <div
                className="flex justify-between items-center cursor-pointer p-1"
                onClick={() => setIsOpen(!isOpen)}
              >
                <h3 className="font-semibold text-sm text-gray-900">PRICE</h3>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </div>

              {/* Content */}
              {isOpen && (
                <div className="space-y-3">
                  {/* Range Slider */}
                  <div className="relative w-full h-1 bg-gray-200 rounded">
                    {/* Track */}
                    <div
                      className="absolute h-1 bg-blue-400 rounded"
                      style={{
                        left: `${(minPrice / 1000) * 100}%`,
                        right: `${100 - (maxPrice / 1000) * 100}%`,
                      }}
                    />
                    {/* Min Thumb */}
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={minPrice}
                      onChange={(e) => {
                        const val = +e.target.value;
                        if (val <= maxPrice - 10) setMinPrice(val);
                      }}
                      className="absolute w-full h-1 appearance-none bg-transparent"
                      style={{ zIndex: minPrice > maxPrice - 50 ? 5 : 3 }}
                    />
                    {/* Max Thumb */}
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={maxPrice}
                      onChange={(e) => {
                        const val = +e.target.value;
                        if (val >= minPrice + 10) setMaxPrice(val);
                      }}
                      className="absolute w-full h-1 appearance-none bg-transparent"
                    />
                  </div>

                  {/* Min / Max Inputs */}
                  {/* Min / Max Inputs */}
                  <div className="flex items-center gap-2">
                    <div className="relative w-full">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        value={minPrice}
                        min={0}
                        max={1000}
                        onChange={(e) => {
                          let val = +e.target.value;
                          if (val < 0) val = 0;
                          if (val > maxPrice - 10) val = maxPrice - 10;
                          setMinPrice(val);
                        }}
                        className="border w-full rounded p-1 pl-6 text-sm" // pl-6 علشان تسيب مساحة للـ $
                        placeholder="min"
                      />
                    </div>

                    <div className="relative w-full">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        value={maxPrice}
                        min={0}
                        max={1000}
                        onChange={(e) => {
                          let val = +e.target.value;
                          if (val > 1000) val = 1000;
                          if (val < minPrice + 10) val = minPrice + 10;
                          setMaxPrice(val);
                        }}
                        className="border w-full rounded p-1 pl-6 text-sm"
                        placeholder="max"
                      />
                    </div>
                  </div>

                  {/* Paid / Free */}
                  {["Paid", "Free"].map((item) => {
                    const isSelected = selectedTypes.includes(item);
                    return (
                      <label
                        key={item}
                        className="flex justify-between items-center text-sm cursor-pointer"
                      >
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleType(item)}
                            className="form-checkbox text-blue-600"
                          />
                          <span
                            className={`ml-2 ${
                              isSelected
                                ? "text-[#3B99CC] font-semibold"
                                : "text-gray-800"
                            }`}
                          >
                            {item}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">1345</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="border border-gray-200 rounded-md p-4 bg-white space-y-4 mt-4">
            <FilterSection
              title="DURATION"
              items={durations}
              isOpen={openSections.DURATION}
              onToggle={() => toggleSection("DURATION")}
              selected={selectedDuration}
              onChange={(name) => handleChange(setSelectedDuration, name)}
            />
          </div>
        </div>

        {/* Courses */}
        {/* Courses */}
<main className="w-3/4 mx-auto ml-24">
  <CoursesList  />
</main>
      </div>
      
    </div>
  );
};

export default CoursesPage;

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "../Wishlist/WishlistContext";
import { useNavigate } from "react-router-dom";
import type { Course } from "../../types";

const OfferedCourse: React.FC = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const [status, setStatus] = useState("All Courses");

  const coursesData: Course[] = [
    {
      id: 1,
      name: "Introduction to UX Design",
      image: "../../../public/images/react.jpeg",
      overview: "Learn the basics of UX design in this introductory course.",
      fees: "350",
      duration: "10 lectures",
      language: "English",
      students: 236568,
      title: "",
      subtitle: "",
      description: "",
      img: "",
      college: "",
      price: 0,
      progress: 0
    },
    {
      id: 2,
      name: "Introduction to UX Design",
      image: "../../../public/images/react.jpeg",
      overview: "Full stack web development from scratch.",
      fees: "200",
      duration: "24 lectures",
      language: "English",
      students: 236568,
      title: "",
      subtitle: "",
      description: "",
      img: "",
      college: "",
      price: 0,
      progress: 0
    },
    {
      id: 3,
      name: "Introduction to UX Design",
      image: "../../../public/images/react.jpeg",
      overview: "Learn the basics of UX design in this introductory course.",
      fees: "250",
      duration: "10 lectures",
      language: "English",
      students: 236568,
      title: "",
      subtitle: "",
      description: "",
      img: "",
      college: "",
      price: 0,
      progress: 0
    },
    {
      id: 4,
      name: "Introduction to UX Design",
      image: "../../../public/images/react.jpeg",
      overview: "Full stack web development from scratch.",
      fees: "200",
      duration: "24 lectures",
      language: "English",
      students: 236568,
      title: "",
      subtitle: "",
      description: "",
      img: "",
      college: "",
      price: 0,
      progress: 0
    },
    {
      id: 5,
      name: "Introduction to UX Design",
      image: "../../../public/images/react.jpeg",
      overview: "Learn the basics of UX design in this introductory course.",
      fees: "350",
      duration: "10 lectures",
      language: "English",
      students: 236568,
      title: "",
      subtitle: "",
      description: "",
      img: "",
      college: "",
      price: 0,
      progress: 0
    },
    {
      id: 6,
      name: "Introduction to UX Design",
      image: "../../../public/images/react.jpeg",
      overview: "Full stack web development from scratch.",
      fees: "200",
      duration: "24 lectures",
      language: "English",
      students: 236568,
      title: "",
      subtitle: "",
      description: "",
      img: "",
      college: "",
      price: 0,
      progress: 0
    },
  ];

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <h1 className="text-lg sm:text-xl md:text-2xl font-semibold">
        Offered Courses ({coursesData.length})
      </h1>

      {/* Status Filter */}
      <div className="flex flex-col gap-1 mt-4">
        <label className="text-gray-600 text-sm font-medium">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-md px-2 py-1 sm:py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-40 sm:w-60 md:w-56"
        >
          {["All Courses", "Active", "Completed", "Pending"].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {coursesData.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-lg border p-2 shadow-sm relative "
          >
            <div className="relative">
              <img
                src={course.image}
                alt={course.name}
                className="rounded-lg mb-4 w-full h-52 object-content"
              />

              <button
                onClick={() => toggleWishlist(course)}
                className="absolute top-2 right-2 p-1 rounded-full"
              >
                <Heart
                  className={`w-6 h-6 transition-colors ${
                    wishlist.some((c) => c.id === course.id)
                      ? "text-red-500 fill-red-500"
                      : "text-white"
                  }`}
                />
              </button>
            </div>
<div className="flex items-center justify-between">
  <h3 className="font-bold text-lg">{course.name}</h3>
  <p className="text-[#4E5566] text-sm">{course.students} 
    <span className="text-[#8C94A3]"> students</span>
     </p>
</div>

            <p className="text-sm text-gray-600">
              {course.duration} • {course.language}
            </p>
            <p className="text-xs text-gray-500 mt-1">{course.overview}</p>

            <div className="flex justify-between items-center mt-4 border-t border-gray-200 w-full mb-3 pt-3">
              <button
                className="w-[50%] ml-2 font-semibold text-[#3B99CC] bg-[#3B99CC1F] px-2 sm:px-6 py-2 rounded shadow-sm"
                onClick={() => navigate(`/details/${course.id}`)}
              >
                View Details
              </button>
              <span className="font-bold text-[#3B99CC]">$ {course.fees}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OfferedCourse;

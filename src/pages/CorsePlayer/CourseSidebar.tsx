/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import axios from "axios";
import {
  Trophy,
  ChevronUp,
  ChevronDown,
  Play,
  CheckCircle2,
} from "lucide-react";
import { FaUnlockAlt } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";
import { IoBookOutline } from "react-icons/io5";
import { RxTrackNext, RxTrackPrevious } from "react-icons/rx";
import { useParams } from "react-router-dom";

interface Course {
  id: number;
  type: string;
  title: string;
  time?: string;
  lessons?: number;
}

// ================== Course Item ==================
const CourseItem = ({ course, index }: { course: Course; index: number }) => {
  const [expanded, setExpanded] = useState(course.type === "main");

  const arrowColor = expanded ? "text-sky-500" : "text-gray-400";
  const isSubLecture = course.type === "completed" && index > 0;
  const isLocked = course.type === "locked";

  const isFirstPackage =
    course.type === "main" ||
    course.type === "completed" ||
    course.type === "locked";

  return (
    <div
      className={`flex flex-col ${
        isFirstPackage ? "bg-[#F3F8FB] rounded-lg" : "bg-white"
      }`}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Icons */}
          {course.type === "main" && (
            <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#3B99CC]">
              <Play className="w-2 h-2 text-white fill-white" />
            </div>
          )}
          {course.type === "completed" && (
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          )}
          {isLocked && <FaUnlockAlt className="w-4 h-4 text-[#515167]" />}
          {course.type === "default" && (
            <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#3B99CC]">
              <Play className="w-2 h-2 text-white fill-white" />
            </div>
          )}

          {/* Title */}
          <h3
            className={`text-sm font-medium ${
              isLocked ? "text-gray-500" : "text-[#252641]"
            }`}
          >
            {course.title}
          </h3>
        </div>

        <div className="flex items-center gap-4">
          {(isSubLecture || isLocked) && course.time && (
            <span className="text-sm text-gray-500">{course.time}</span>
          )}

          {!isSubLecture && !isLocked && (
            <button onClick={() => setExpanded(!expanded)}>
              {expanded ? (
                <ChevronUp className={`-mr-4 w-7 h-7 ${arrowColor}`} />
              ) : (
                <ChevronDown
                  className={`-mr-4 w-7 h-7 text-[#252641CC] ${arrowColor}`}
                />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Time + Lessons */}
      {!isSubLecture && course.time && course.lessons && (
        <div className="flex justify-between items-center ml-9 text-sm text-gray-600 mb-2">
          <div className="flex items-center gap-1">
            <MdAccessTime className="w-4 h-4" />
            <span>{!isLocked ? course.time : ""}</span>
          </div>
          <div className="flex items-center gap-1">
            <IoBookOutline className="w-4 h-4" />
            <span>{course.lessons} Lessons</span>
          </div>
        </div>
      )}
    </div>
  );
};

// ================== Sidebar ==================
export default function CourseSidebar() {
  const { id } = useParams<{ id: string }>();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await axios.get(
          `http://194.238.22.100:3000/api/v1/courses/${id}/content?lang=en`,
          {
            headers: {
              Authorization: `Bearer_${localStorage.getItem("token")}`,
            },
          }
        );

        console.log("API Response:", res.data);

        const lectures = res.data?.data?.lectures || [];
        const mappedCourses: Course[] = lectures.map(
          (lecture: any, i: number) => ({
            id: lecture.id || i,
            type: lecture.status || "default",
            title: lecture.title || `Lecture ${i + 1}`,
            time: lecture.duration,
            lessons: lecture.lessonsCount,
          })
        );

        setCourses(mappedCourses);
      } catch (err) {
        console.error("Error fetching course content:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchContent();
  }, [id]);

  return (
    <div className="w-full lg:w-[35%] bg-white h-fit flex flex-col">
      {/* Header */}
      
      <div className="bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-[#252641]">Course Contents</h2>
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: "conic-gradient(#C75D0A 0% 70%, #FDEAD7 70% 100%)",
            }}
          >
            <div className="flex items-center justify-center p-6">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  background: "conic-gradient(#C75D0A 0% 70%, #FDEAD7 70% 100%)",
                }}
              >
                <div className="w-16 h-16 rounded-full bg-[#FDEAD7] flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#C75D0A] flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-[#3B99CC] text-sm font-semibold">
            {courses.filter((c) => c.type === "completed").length}/
            {courses.length}
          </span>
          <span className="text-[#3B99CC] text-sm uppercase">Completed</span>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 flex gap-1">
          {courses.map((c, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded ${
                c.type === "completed" ? "bg-[#3B99CC]" : "bg-[#3B99CC]/25"
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Scrollable List */}
      <div
        className="overflow-y-auto max-h-[600px] pr-2
        [&::-webkit-scrollbar]:w-1.5
        [&::-webkit-scrollbar]:h-[1px]
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:bg-[#3B99CC]
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:min-h-[20px]
        [&::-webkit-scrollbar-thumb:hover]:bg-[#3B99CC]
        flex-1"
      >
        {loading ? (
          <p className="p-4 text-gray-500">Loading...</p>
        ) : courses.length === 0 ? (
          <p className="p-4 text-gray-500">No lectures available</p>
        ) : (
          courses.map((c, i) => <CourseItem key={c.id} course={c} index={i} />)
        )}
      </div>

      {/* Footer buttons */}
      <div className="flex justify-between p-4 border-t bg-white">
        <button className="px-6 py-2 rounded-lg bg-gray-100 text-gray-600 font-medium">
          <RxTrackPrevious className="font-extrabold text-[#696984] w-5 h-5" />
        </button>
        <button className="px-6 py-2 rounded-lg bg-sky-500 text-white font-medium flex items-center gap-2">
          <RxTrackNext className="text-white w-5 h-5 font-bold" />
          Next
        </button>
      </div>
    </div>
  );
}

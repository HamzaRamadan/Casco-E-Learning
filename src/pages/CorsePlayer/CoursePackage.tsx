// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState } from "react";
// import { Play, ChevronUp, ChevronDown, CheckCircle2 } from "lucide-react";
// import { FaUnlockAlt } from "react-icons/fa";
// import { MdAccessTime } from "react-icons/md";
// import { IoBookOutline } from "react-icons/io5";

// export const CoursePackage = ({ mainCourse, subCourses }: any) => {
//   const [expanded, setExpanded] = useState(true);

//   return (
//     <div className="bg-[#F3F8FB] rounded-lg shadow-sm mb-4">
//       {/* Main Lecture */}
//       <div className="p-4 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#3B99CC]">
//             <Play className="w-2 h-2 text-white fill-white" />
//           </div>
//           <h3 className="text-sm font-medium text-[#252641]">
//             {mainCourse.title}
//           </h3>
//         </div>

//         <button onClick={() => setExpanded(!expanded)}>
//           {expanded ? (
//             <ChevronUp className="w-6 h-6 text-sky-500" />
//           ) : (
//             <ChevronDown className="w-6 h-6 text-gray-400" />
//           )}
//         </button>
//       </div>

//       {/* Bottom row for main */}
//       {expanded && mainCourse.time && mainCourse.lessons && (
//         <div className="flex justify-between items-center ml-9 text-sm text-gray-600 mb-2 pr-4">
//           <div className="flex items-center gap-1">
//             <MdAccessTime className="w-4 h-4" />
//             <span>{mainCourse.time}</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <IoBookOutline className="w-4 h-4" />
//             <span>{mainCourse.lessons} Lessons</span>
//           </div>
//         </div>
//       )}

//       {/* Sub Lectures */}
//       {expanded && (
//         <div className="pl-9 pr-4 pb-4 flex flex-col gap-2">
//           {subCourses.map((course: any, idx: number) => (
//             <div
//               key={idx}
//               className="flex items-center justify-between border-b last:border-none py-2"
//             >
//               <div className="flex items-center gap-3">
//                 {course.type === "completed" && (
//                   <CheckCircle2 className="w-6 h-6 text-green-500" />
//                 )}
//                 {course.type === "locked" && (
//                   <FaUnlockAlt className="w-4 h-4 text-[#515167]" />
//                 )}
//                 <h4
//                   className={`text-sm font-medium ${
//                     course.type === "locked"
//                       ? "text-gray-500"
//                       : "text-[#252641]"
//                   }`}
//                 >
//                   {course.title}
//                 </h4>
//               </div>

//               {course.time && (
//                 <span className="text-sm text-gray-500">{course.time}</span>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// // الصفحه دى مش هستخدمها دلوقتى هستخدمها لما اربط بال api  تمام

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Check } from "lucide-react";
import axios from "axios";
import { API_BASE } from "../../context/utils";
import { toast } from "react-toastify";

const options = [
  { id: "elearning", title: "E-Learning", desc: "Learn online anytime, anywhere" },
  { id: "online", title: "Online", desc: "Learn online" },
  { id: "onsite", title: "Onsite", desc: "Attend classes at our branch" },
  { id: "hybrid", title: "Hybrid", desc: "Combine online learning with in-branch sessions" },
];

interface EnrollmentTypeProps {
  courseId: number;
  onClose: () => void;
}

export default function EnrollmentType({ courseId, onClose }: EnrollmentTypeProps) {
  const [selected, setSelected] = useState("elearning");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.post(
        `${API_BASE}/enrollment/${courseId}`,
        { EnrollmentMode: selected.toUpperCase() },
        { headers: { Authorization: `Bearer_${token}` } }
      );

      console.log("Enrolled ✅", res.data);
      console.log("Enrolled ✅", res.data.message);
      toast("Enrolled ✅", res.data.message)
      onClose(); 
    } catch (err: any) {
      console.error("Enrollment failed:", err.response?.data?.message || err.message);
      toast( err.response?.data?.message || err.message)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="relative bg-white rounded-2xl shadow-lg px-12 py-6 w-[400px]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-[#000000] font-extrabold text-lg"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-xl mt-10 font-bold text-center text-[#262626]">
          Choose Your Enrollment Type
        </h2>
        <p className="text-sm text-[#4C4C4D] text-center mt-1">
          Please select how you’d like to join this course
        </p>

        {/* Options */}
        <div className="mt-6 space-y-3">
          {options.map((opt) => (
            <div
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition
                ${selected === opt.id ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}
            >
              <div
                className={`w-5 h-5 flex items-center justify-center rounded-full border
                  ${selected === opt.id ? "bg-blue-500 border-blue-500" : "border-gray-300"}`}
              >
                {selected === opt.id && <Check size={14} className="text-white" />}
              </div>
              <div>
                <p className="font-semibold text-[#000000]">{opt.title}</p>
                <p className="text-sm text-[#4C4C4D]">{opt.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <button
          onClick={handleContinue}
          disabled={loading}
          className="mt-6 w-full bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition disabled:bg-gray-400"
        >
          {loading ? "Loading..." : "Continue"}
        </button>
      </div>
    </div>
  );
}

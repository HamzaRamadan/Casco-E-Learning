/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import Account from "./Account";
import { useLanguage } from "../context/useLanguage";
import {
  Eye,
  EyeOff,
  Trash2,
  Upload,
  X,
  CreditCard,
  Calendar,
  Lock,
} from "lucide-react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import { API_BASE } from "../context/utils";
import { toast } from "react-toastify";

interface JwtPayload {
  id: number;
  email: string;
  name: string;
}
const AddPaymentModal: React.FC<{
  onClose: () => void;
  onAdd: (cardNumber: string, cardType: string) => void;
}> = ({ onClose, onAdd }) => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholder, setCardholder] = useState("");
  const [loading, setLoading] = useState(false);

  const detectCardType = (number: string) => {
    if (/^4/.test(number)) return "Visa";
    if (/^5[1-5]/.test(number)) return "MasterCard";
    if (/^3[47]/.test(number)) return "Amex";
    return "Card";
  };

  // 🟢 تنسيق الـ Expiry ليكون MM/YY فقط
  

  const handleSave = async () => {
    if (!cardNumber || !expiry || !cvv || !cardholder) {
      toast.error("⚠️ Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token")?.trim();
      if (!token) {
        toast.error("❌ No token found, please login again");
        return;
      }

      const response = await axios.post(
        `${API_BASE}/payment-methods/`,
        {
          cardNumber,
          cvv,
          expiryDate: expiry, // ✅ بقت مضمونة MM/YY
          cardHolderName: cardholder,
        },
        {
          headers: {
            Authorization: `Bearer_${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // ✅ نجح الحفظ
      const type = detectCardType(cardNumber);
      onAdd(cardNumber, type);
      toast.success("✅ Card added successfully");
      console.log("📤 Saved card:", response.data);

      onClose();
    } catch (err: any) {
      console.error("❌ Error adding card:", err.response?.data || err);
      toast.error(err.response?.data.errors[0]?.message || "Failed to add card");
      console.log(err.response?.data.errors[0]?.message)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-md p-6 relative">
        {/* ❌ زرار إغلاق */}
        <button
          onClick={onClose}
          className="absolute left-6 top-6 text-[#000000] text-2xl font-bold"
        >
          <X size={30} />
        </button>

        {/* عنوان */}
        <h2 className="text-xl font-semibold text-center m-10 text-[#262626]">
          Add Payment Method
        </h2>

        {/* الفورم */}
        <div className="space-y-5">
          {/* Card Number */}
          <div className="flex flex-col gap-1">
            <label className="text-lg font-medium text-[#262626]">
              Card Number
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) =>
                  setCardNumber(e.target.value.replace(/\D/g, ""))
                } // يمنع أي حاجة غير أرقام
                maxLength={16}
                className="w-full pr-10 pl-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <CreditCard
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
            </div>
          </div>

          {/* Expiry Date */}
<div className="flex flex-col gap-1">
  <label className="text-lg font-medium text-[#262626]">
    Expiry Date
  </label>
  <div className="relative">
    <input
      type="text"
      placeholder="MM/YY"
      value={expiry}
      maxLength={5} // 5 حروف (مثال: 12/26)
      onChange={(e) => {
        let val = e.target.value.replace(/\D/g, ""); // شيل أي حروف مش أرقام
        if (val.length >= 3) {
          val = val.slice(0, 2) + "/" + val.slice(2, 4);
        }
        setExpiry(val);
      }}
      className="w-full pr-10 pl-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
    <Calendar
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      size={18}
    />
  </div>
</div>


          {/* CVV */}
          <div className="flex flex-col gap-1">
            <label className="text-lg font-medium text-[#262626]">CVV</label>
            <div className="relative">
              <input
                type="password"
                placeholder="CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                maxLength={4}
                className="w-full pr-10 pl-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <Lock
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
            </div>
          </div>

          {/* Cardholder Name */}
          <div className="flex flex-col gap-1">
            <label className="text-lg font-medium text-[#262626]">
              Cardholder Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Cardholder Name"
                value={cardholder}
                onChange={(e) => setCardholder(e.target.value)}
                className="w-full pr-10 pl-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        {/* زرار الحفظ */}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full mt-6 bg-[#3B99CC] text-white p-3 rounded-lg  transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add"}
        </button>
      </div>
    </div>
  );
};

const AccountSettingsPage: React.FC = () => {
  const { lang } = useLanguage();
  const isRTL = lang === "ar";

  const t = {
    en: {
      accountSettings: "Account Settings",
      username: "Username",
      email: "Email",
      saveChanges: "Save Changes",
      payment: "Payment",
      savedMethods: "Saved Payment Methods",
      addMethod: "Add Payment Method",
      changePassword: "Change password",
      password: "Password",
      confirmNew: "Confirm new password",
    },
    ar: {
      accountSettings: "إعدادات الحساب",
      username: "اسم المستخدم",
      email: "البريد الإلكتروني",
      saveChanges: "حفظ التغييرات",
      payment: "الدفع",
      savedMethods: "طرق الدفع المحفوظة",
      addMethod: "إضافة طريقة دفع",
      changePassword: "تغيير كلمة المرور",
      password: "كلمة المرور",
      confirmNew: "تأكيد كلمة المرور الجديدة",
    },
  };
  // const  avatar1 = "/images/avatar.png"

  const texts = t[lang];

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [, setAvatarFile] = useState<File | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [savedCards, setSavedCards] = useState<
    { number: string; type: string }[]
  >([]);
   const [showConfirm, setShowConfirm] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // ✅ username + email من التوكن
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log(token);
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        console.log(decoded);
        if (decoded?.name) setUsername(decoded.name);
        if (decoded?.email) setEmail(decoded.email);
      } catch (err) {
        console.error("Invalid token:", err);
      }
    }

    // ✅ جِيب بيانات اليوزر من localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed.avatar) setProfileImage(parsed.avatar);
      if (parsed.username) setUsername(parsed.username);
      if (parsed.email) setEmail(parsed.email);
    }
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };
useEffect(() => {
  const storedCards = localStorage.getItem("savedCards");
  if (storedCards) {
    setSavedCards(JSON.parse(storedCards));
  }
}, []);

  const handleAddCard = (cardNumber: string, cardType: string) => {
    const last4 = cardNumber.slice(-4);
    const newCards = [...savedCards, { number: `****${last4}`, type: cardType }];
  setSavedCards(newCards);
  localStorage.setItem("savedCards", JSON.stringify(newCards)); // ✅ تخزين في localStorage
};

  const handleDeleteCard = (index: number) => {
    setSavedCards((prev) => {
      const newCards = [...prev];
      newCards.splice(index, 1);
          setSavedCards(newCards);
          localStorage.setItem("savedCards", JSON.stringify(newCards)); 
    toast.success("✅ Card deleted successfully");

      return newCards;
    });
  };

  // ✅ رفع البيانات + الصورة (جاهز مع localStorage)
  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem("token")?.trim();
      if (!token) {
        toast.error("❌ No token found, please login again");
        return;
      }

      const formData = new FormData();
      formData.append("username", username); 

      const fileInput =
        document.querySelector<HTMLInputElement>("#profileUpload");
      if (fileInput?.files?.[0]) {
        formData.append("image", fileInput.files[0]);
      }

      console.log("📤 Sending formData:", [...formData.entries()]);

      const response = await axios.put(
        `${API_BASE}/Users/updateProfile`,
        formData,
        {
          headers: {
            Authorization: `Bearer_${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("✅ Profile updated successfully");
      console.log(response);

      localStorage.setItem("user", JSON.stringify(response.data.user));

      // ✅ ابعت event مخصص علشان Account يسمعله
      window.dispatchEvent(new Event("userUpdated"));
    } catch (err: any) {
      console.error(
        "❌ Error in handleSaveProfile:",
        err.response?.data || err
      );
      toast.error("Update failed! ⚠️");
    }
  };

  // فوق في useState
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  // ✅ دالة تغيير الباسورد
  const handleChangePassword = async () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      toast.error("⚠️ Please fill all fields");
      return;
    }

    if (passwords.new !== passwords.confirm) {
      toast.error("❌ Passwords do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token")?.trim();
      if (!token) {
        toast.error("⚠️ No token found, please login again");
        return;
      }

      const response = await axios.put(
        `${API_BASE}/auth/change-password`,
        {
          currentPassword: passwords.current,
          newPassword: passwords.new,
          confirmPassword: passwords.confirm,
        },
        {
          headers: {
            Authorization: `Bearer_${token}`,
          },
        }
      );

      toast.success("✅ Password changed successfully");
      console.log(response);

      // reset fields
      setPasswords({ current: "", new: "", confirm: "" });
    } catch (err: any) {
      console.error("❌ Error changing password:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Password change failed");
    }
  };

  return (
    <div
      className={`min-h-screen w-full bg-white text-gray-800 ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mt-44"></div>
      <Account />

      <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-20 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div
              className="border border-gray-200 rounded-md p-4 w-64 flex flex-col items-center"
              dir={isRTL ? "rtl" : "ltr"}
            >
              <div className="relative w-full aspect-square rounded overflow-hidden mb-2">
                <img
  src={profileImage || "/images/avatar.png"} // الصورة الفعلية أو الافتراضية
  alt="Profile"
  className="w-full h-full object-cover rounded"
/>

                <label className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-sm py-1 cursor-pointer inline-flex items-center justify-center gap-2">
                  <input
                    id="profileUpload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                  <Upload />
                  {isRTL ? "رفع الصورة" : "Upload Photo"}
                </label>
              </div>
              <p className="text-xs mt-1 text-gray-500 text-center">
                {isRTL
                  ? "يجب أن تكون الصورة أقل من 1 ميغابايت ونسبة الصورة 1:1"
                  : "Image size should be under 1MB and ratio 1:1"}
              </p>
            </div>
          </div>

          {/* Account Settings */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-lg font-semibold mb-4">
                {texts.accountSettings}
              </h2>
              <div className="space-y-6">
                {/* Username */}
                <div className="space-y-2">
                  <label htmlFor="username">{texts.username}</label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-4 py-2"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email">{texts.email}</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    readOnly //  خلى الإيميل للعرض فقط
                    className="w-full border border-gray-300 rounded-md px-4 py-2 bg-gray-100 cursor-not-allowed"
                  />
                </div>

                {/* Save Button */}
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="bg-[#3B99CC] text-white px-6 py-2 rounded-md "
                >
                  {texts.saveChanges}
                </button>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="text-lg font-semibold mb-4">{texts.payment}</h2>
              <p className="text-sm mb-2">{texts.savedMethods}</p>

              {savedCards.map((card, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-md border border-gray-300 mb-2"
                >
                  <span className="flex items-center gap-2 text-sm text-gray-700">
                    {card.type === "Visa" && "💳 Visa"}
                    {card.type === "MasterCard" && "💳 MasterCard"}
                    {card.type === "Amex" && "💳 Amex"}
                    {card.number}
                  </span>
                   <button
            className="text-[#F14F4F] "
            onClick={() => {
              setDeleteIndex(index);
              setShowConfirm(true);
            }}
          >
            <Trash2 />
          </button>
                </div>
              ))}


{/* ✅ Popup Confirmation */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-sm">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Are you sure?
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Do you really want to delete this card?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={() => {
                  if (deleteIndex !== null) handleDeleteCard(deleteIndex);
                  setShowConfirm(false);
                  setDeleteIndex(null);
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}


              <button
                className="mt-4 flex items-center gap-2 text-white bg-[#3B99CC] px-4 py-2 rounded  text-sm"
                onClick={() => setShowPaymentModal(true)}
              >
                + {texts.addMethod}
              </button>
            </div>

            {/* Change Password */}
            <div>
              <h2 className="text-lg font-semibold mb-4">
                {texts.changePassword}
              </h2>

              <div className="space-y-4">
                {/* Current Password */}
                <div className="relative w-96 flex flex-col gap-1">
                  <label
                    htmlFor="current"
                    className="text-sm font-inter text-[#1D2026]"
                    style={{ fontWeight: 400, fontSize: 14 }}
                  >
                    currentPassword
                  </label>
                  <input
                    id="current"
                    type={showPassword.current ? "text" : "password"}
                    placeholder={texts.password}
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({ ...passwords, current: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 pr-10 text-sm focus:outline-none"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-10 -translate-y-1/2 text-gray-500"
                    onClick={() =>
                      setShowPassword((prev) => ({
                        ...prev,
                        current: !prev.current,
                      }))
                    }
                  >
                    {showPassword.current ? <EyeOff /> : <Eye />}
                  </button>
                </div>

                {/* New Password */}
                <div className="relative w-96 flex flex-col gap-1">
                  <label
                    htmlFor="new"
                    className="text-sm font-inter text-[#1D2026]"
                    style={{ fontWeight: 400, fontSize: 14 }}
                  >
                    newPassword
                  </label>
                  <input
                    id="new"
                    type={showPassword.new ? "text" : "password"}
                    placeholder={texts.password}
                    value={passwords.new}
                    onChange={(e) =>
                      setPasswords({ ...passwords, new: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 pr-10 text-sm focus:outline-none"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-10 -translate-y-1/2 text-gray-500"
                    onClick={() =>
                      setShowPassword((prev) => ({ ...prev, new: !prev.new }))
                    }
                  >
                    {showPassword.new ? <EyeOff /> : <Eye />}
                  </button>
                </div>

                {/* Confirm New Password */}
                <div className="relative w-96 flex flex-col gap-1">
                  <label
                    htmlFor="confirm"
                    className="text-sm font-inter text-[#1D2026]"
                    style={{ fontWeight: 400, fontSize: 14 }}
                  >
                    {texts.confirmNew}
                  </label>
                  <input
                    id="confirm"
                    type={showPassword.confirm ? "text" : "password"}
                    placeholder={texts.confirmNew}
                    value={passwords.confirm}
                    onChange={(e) =>
                      setPasswords({ ...passwords, confirm: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 pr-10 text-sm focus:outline-none"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-10 -translate-y-1/2 text-gray-500"
                    onClick={() =>
                      setShowPassword((prev) => ({
                        ...prev,
                        confirm: !prev.confirm,
                      }))
                    }
                  >
                    {showPassword.confirm ? <EyeOff /> : <Eye />}
                  </button>
                </div>

                {/* Submit button */}
                
                  <button
                className="mt-4 flex items-center gap-2 text-white bg-[#3B99CC] px-6 py-3 rounded  text-sm"
                type="button"
                  onClick={handleChangePassword}
              >
                  {texts.changePassword}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Payment Modal */}
        {showPaymentModal && (
          <AddPaymentModal
            onClose={() => setShowPaymentModal(false)}
            onAdd={handleAddCard}
          />
        )}
      </div>
    </div>
  );
};

export default AccountSettingsPage;

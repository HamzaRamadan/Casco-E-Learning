import React, { useState } from "react";
import jsPDF from "jspdf";
import Account from "./Account";
import Pagination from "../components/Pagination";
import { useLanguage } from "../context/useLanguage";
import {
  CheckCircle2,
  BadgeDollarSign,
  ReceiptText,
  SquareCheck,
  Play,
  Captions,
} from "lucide-react";
import { PiCurrencyDollarSimpleBold } from "react-icons/pi";

interface Invoice {
  id: number;
  number: string;
  date: string;
  courses: number;
  amount: string;
  method: string;
  status: "Paid" | "Pending";
}

const invoices: Invoice[] = [
  {
    id: 1,
    number: "INV-2024-001",
    date: "04 Aug 2025",
    courses: 3,
    amount: "$75.00 USD",
    method: "Credit Card",
    status: "Paid",
  },
  {
    id: 2,
    number: "INV-2024-002",
    date: "05 Aug 2025",
    courses: 2,
    amount: "$50.00 USD",
    method: "Credit Card",
    status: "Paid",
  },
  {
    id: 3,
    number: "INV-2024-003",
    date: "06 Aug 2025",
    courses: 1,
    amount: "$25.00 USD",
    method: "PayPal",
    status: "Paid",
  },
];

const PurchaseHistoryPage: React.FC = () => {
  const { lang } = useLanguage();
  const isRTL = lang === "ar";
  const [filter, setFilter] = useState<"All" | "Paid" | "Pending">("All");

  const filteredInvoices =
    filter === "All"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  const translations = {
    en: {
      title: "Purchase History",
      totalTransactions: "Total Transactions",
      pendingTransactions: "Pending Transactions",
      paidTransactions: "Paid Transactions",
      totalPaid: "Total Paid",
      status: "Status",
      download: "Download",
      invoiceNumber: "Invoice Number",
      courses: "Courses",
      method: "Method",
      paid: "🟢 Paid",
      pending: "🟡 Pending",
    },
    ar: {
      title: "سجل المشتريات",
      totalTransactions: "إجمالي المعاملات",
      pendingTransactions: "المعاملات المعلقة",
      paidTransactions: "المعاملات المدفوعة",
      totalPaid: "إجمالي المدفوع",
      status: "الحالة",
      download: "تحميل",
      invoiceNumber: "رقم الفاتورة",
      courses: "الدورات",
      method: "طريقة الدفع",
      paid: "🟢 مدفوع",
      pending: "🟡 معلق",
    },
  };

  const t = translations[lang];

  const generatePDF = (invoice: Invoice) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Invoice", 14, 22);
    doc.setFontSize(12);
    doc.text(`${t.invoiceNumber}: ${invoice.number}`, 14, 40);
    doc.text(`Date: ${invoice.date}`, 14, 50);
    doc.text(`${t.courses}: ${invoice.courses}`, 14, 60);
    doc.text(`Amount: ${invoice.amount}`, 14, 70);
    doc.text(`${t.method}: ${invoice.method}`, 14, 80);
    doc.text(`${t.status}: ${invoice.status}`, 14, 90);
    doc.save(`${invoice.number}.pdf`);
  };

  return (
    <div
      className={`min-h-screen w-full bg-white text-gray-800 ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mt-44" />
      <Account />
      <div className="max-w-6xl mx-auto p-6 font-sans">
        {/* Header */}
        <div
          className={`mt-24 sm:mt-20 md:mt-1 lg:mt-2 mb-5 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <h1 className="text-2xl sm:text-xl md:text-2xl font-inter font-semibold text-[24px] leading-[32px]">
            {t.title}
          </h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div
            onClick={() => setFilter("All")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#FFEEE8] cursor-pointer hover:shadow-md"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#FF7747]">
              <BadgeDollarSign size={32} />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] text-[#262626]">
                {invoices.length}
              </div>
              <div className="text-sm text-gray-600">{t.totalTransactions}</div>
            </div>
          </div>

          <div
            onClick={() => setFilter("Pending")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#EBEBFF] cursor-pointer hover:shadow-md"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#7457FF]">
              <ReceiptText size={32} />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] text-[#262626]">
                {invoices.filter((i) => i.status === "Pending").length}
              </div>
              <div className="text-sm text-gray-600">
                {t.pendingTransactions}
              </div>
            </div>
          </div>

          <div
            onClick={() => setFilter("Paid")}
            className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#E1F7E3] cursor-pointer hover:shadow-md"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#16A34A]">
              <CheckCircle2 />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] text-[#262626]">
                {invoices.filter((i) => i.status === "Paid").length}
              </div>
              <div className="text-sm text-gray-600">{t.paidTransactions}</div>
            </div>
          </div>

          <div className="rounded-md shadow-sm p-4 flex items-center gap-4 border bg-[#EEF2FF]">
            <div className="w-12 h-12 flex items-center justify-center bg-white text-lg text-[#4F46E5]">
              <SquareCheck size={32} />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <div className="font-inter font-normal text-[24px] leading-[32px] text-[#262626]">
                
                {invoices
                  .filter((i) => i.status === "Paid")
                  .reduce(
                    (sum, inv) =>
                      sum +
                      parseFloat(
                        inv.amount.replace("$", "").replace(" USD", "")
                      ),
                    0
                  )}
              </div>
              <div className="text-sm text-gray-600">{t.totalPaid}</div>
            </div>
          </div>
        </div>

        {/* Invoice List */}
        <div className="space-y-4 mt-6">
          {filteredInvoices.map((invoice) => (
            <div
              key={invoice.id}
              className="bg-white shadow-sm border border-gray-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between"
            >
              {/* Left side */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-lg font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-poppins font-medium text-[20px] leading-[100%] text-[#262626] mb-1">
                    {t.invoiceNumber}: {invoice.number}
                  </h3>
                  <p className="font-poppins font-normal text-[15px] leading-[100%] text-[#3B99CC] px-2 py-2 rounded mb-1 inline-block">
                    {invoice.date}
                  </p>
                  <div className="text-sm text-gray-500 flex flex-wrap gap-2 mt-1">
                    <span className="inline-flex items-center gap-2">
                      <Play
                        size={22}
                        className=" border-2 border-[#564FFD] text-[#564FFD] rounded-full p-1"
                      />
                      <span>
                        {invoice.courses} {t.courses}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2 ">
                      <PiCurrencyDollarSimpleBold className="text-[#FF6636]" size={20}  />
                      {invoice.amount}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Captions className="text-[#23BD33]" size={20} />
                      {invoice.method}
                    </span>
                    <span
                      className={`font-medium ${
                        invoice.status === "Paid"
                          ? "text-green-500"
                          : "text-yellow-500"
                      }`}
                    >
                      {invoice.status === "Paid" ? t.paid : t.pending}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right side */}
              <div className="mt-3 sm:mt-0">
                <button
                  onClick={() => generatePDF(invoice)}
                  className={`px-4 py-2 rounded-full w-32 text-sm font-medium text-white ${
                    invoice.status === "Paid"
                      ? "bg-[#23BD33] hover:bg-green-500"
                      : "bg-yellow-400 hover:bg-yellow-500"
                  } transition`}
                >
                  {t.download}
                </button>
              </div>
            </div>
          ))}
        </div>

        <Pagination />
      </div>
    </div>
  );
};

export default PurchaseHistoryPage;

"use client";

import { useState, useEffect } from "react";
import {
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiSend,
  FiCopy,
  FiCheck,
  FiUploadCloud,
  FiFileText,
} from "react-icons/fi";
import { FaLandmark } from "react-icons/fa";
import Link from "next/link";
import { PROGRAMS, SITE_CONFIG } from "@/data/site";

interface ReserveSeatModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp", "application/pdf"];
const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB

export default function ReserveSeatModal({
  isOpen,
  onClose,
  defaultCourse = PROGRAMS[0].optionValue,
}: ReserveSeatModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: defaultCourse,
    message: "",
    website: "", // Honeypot field
  });

  const [screenshotBase64, setScreenshotBase64] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [fileError, setFileError] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Lock background page scroll completely when popup modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setFileError("Please upload a PNG, JPG, WebP image or PDF receipt.");
      setFileName("");
      setScreenshotBase64("");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError("File is too large. Maximum allowed size is 4 MB.");
      setFileName("");
      setScreenshotBase64("");
      e.target.value = "";
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setScreenshotBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setResponseMsg("");

    try {
      const payload = {
        ...formData,
        formType: "payment_confirmation",
        paymentScreenshot: screenshotBase64,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setResponseMsg(data.message || "We will confirm your enrollment within 24 hours.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          course: defaultCourse,
          message: "",
          website: "",
        });
        setScreenshotBase64("");
        setFileName("");
      } else {
        setStatus("error");
        setResponseMsg(data.error || "Failed to submit confirmation.");
      }
    } catch {
      setStatus("error");
      setResponseMsg("Network error. Please try again or contact us on WhatsApp.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      className="fixed inset-0 z-[999] w-screen h-screen min-h-screen flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto bg-sage-950/98 backdrop-blur-2xl animate-in fade-in duration-200 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className="relative w-full max-w-full sm:max-w-3xl md:max-w-4xl bg-cream-50 sm:rounded-3xl rounded-none shadow-2xl border border-sage-300 overflow-hidden flex flex-col my-auto max-h-screen sm:max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-sage-900 text-cream-50 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between border-b border-sage-800 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-gold-400 flex-shrink-0 bg-sage-950 p-0.5 shadow-md">
              <img
                src="/logo.png"
                alt="Huzaifa's Online Quran Classes Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold text-gold-400 uppercase tracking-widest block leading-tight">
                {SITE_CONFIG.brandName}
              </span>
              <h2
                id="reserve-modal-title"
                className="font-serif font-bold text-base sm:text-xl text-cream-50 leading-tight"
              >
                Tuition Payment & Enrollment Confirmation
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-sage-800 text-cream-100 flex items-center justify-center hover:bg-sage-700 hover:text-gold-400 transition-colors flex-shrink-0 cursor-pointer"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 font-sans [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <p className="text-xs sm:text-sm font-semibold text-sage-900 bg-sage-50 border border-sage-200 rounded-xl px-4 py-2.5">
            New students should <span className="font-extrabold text-sage-900">book a free trial class first</span> — no advance payment is required before meeting {SITE_CONFIG.teacherShortName}. Use this form after your trial and plan are confirmed.
          </p>

          {/* Meezan Bank Info Box */}
          <div className="bg-sage-900 text-cream-50 rounded-xl p-3.5 sm:p-4 border border-gold-500/40 space-y-2.5 shadow-sm">
            <div className="flex items-center gap-2 border-b border-sage-800 pb-2">
              <FaLandmark className="text-gold-400 text-sm flex-shrink-0" />
              <h3 className="font-serif font-bold text-xs sm:text-sm text-gold-400">
                Meezan Bank Account Details (For Confirmed Students)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <div className="bg-sage-950/70 p-2.5 rounded-lg border border-sage-800">
                <span className="text-sage-300 font-bold block uppercase text-[9px] tracking-wider">
                  Receiver Name
                </span>
                <span className="text-cream-50 font-extrabold text-xs sm:text-sm block mt-0.5">
                  {SITE_CONFIG.bankDetails.receiverName}
                </span>
              </div>

              <div className="bg-sage-950/70 p-2.5 rounded-lg border border-sage-800">
                <span className="text-sage-300 font-bold block uppercase text-[9px] tracking-wider">
                  Bank Name
                </span>
                <span className="text-cream-50 font-extrabold text-xs sm:text-sm block mt-0.5">
                  {SITE_CONFIG.bankDetails.bankName}
                </span>
              </div>

              <div className="bg-sage-950/70 p-2.5 rounded-lg border border-sage-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sage-300 font-bold block uppercase text-[9px] tracking-wider">
                    Account Number
                  </span>
                  <span className="text-gold-400 font-mono font-extrabold text-xs sm:text-sm block mt-0.5 select-all break-all">
                    {SITE_CONFIG.bankDetails.accountNumber}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONFIG.bankDetails.accountNumber, "account")}
                  className="p-1.5 rounded bg-gold-400/20 text-gold-400 hover:bg-gold-400/30 transition-colors flex-shrink-0 cursor-pointer"
                  title="Copy Account Number"
                  aria-label="Copy Account Number"
                >
                  {copiedField === "account" ? (
                    <FiCheck className="w-3.5 h-3.5 text-green-400" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="bg-sage-950/70 p-2.5 rounded-lg border border-sage-800 flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="text-sage-300 font-bold block uppercase text-[9px] tracking-wider">
                    IBAN
                  </span>
                  <span className="text-gold-400 font-mono font-extrabold text-[11px] sm:text-xs block mt-0.5 select-all break-all">
                    {SITE_CONFIG.bankDetails.iban}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONFIG.bankDetails.iban, "iban")}
                  className="p-1.5 rounded bg-gold-400/20 text-gold-400 hover:bg-gold-400/30 transition-colors flex-shrink-0 cursor-pointer"
                  title="Copy IBAN"
                  aria-label="Copy IBAN"
                >
                  {copiedField === "iban" ? (
                    <FiCheck className="w-3.5 h-3.5 text-green-400" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Feedback Toasts */}
          {status === "success" && (
            <div
              role="status"
              className="p-3.5 rounded-xl bg-sage-100 border border-sage-300 text-sage-900 text-xs flex items-start gap-2.5"
            >
              <FiCheckCircle className="text-sage-700 w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-sm">Confirmation Sent Successfully!</p>
                <p className="font-bold text-sage-900 mt-0.5">{responseMsg}</p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-start gap-2.5"
            >
              <FiAlertCircle className="text-red-600 w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-sm">Submission Error</p>
                <p className="font-semibold text-red-800 mt-0.5">{responseMsg}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-[10px] font-extrabold uppercase tracking-wider text-sage-900 mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Student or parent full name"
                  className="w-full px-3 py-2 rounded-lg bg-cream-100 border border-sage-300 text-xs font-bold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-[10px] font-extrabold uppercase tracking-wider text-sage-900 mb-1"
                >
                  Email Address *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 rounded-lg bg-cream-100 border border-sage-300 text-xs font-bold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-[10px] font-extrabold uppercase tracking-wider text-sage-900 mb-1"
                >
                  WhatsApp / Phone Number *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+44 7700 900000"
                  className="w-full px-3 py-2 rounded-lg bg-cream-100 border border-sage-300 text-xs font-bold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-course"
                  className="block text-[10px] font-extrabold uppercase tracking-wider text-sage-900 mb-1"
                >
                  Selected Monthly Plan *
                </label>
                <select
                  id="modal-course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg bg-cream-100 border border-sage-300 text-xs font-extrabold text-sage-900 focus:outline-none focus:ring-2 focus:ring-sage-700"
                >
                  {PROGRAMS.map((program) => (
                    <option key={program.id} value={program.optionValue}>
                      {program.optionValue}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Payment Screenshot File Upload */}
            <div>
              <label
                htmlFor="modal-receipt"
                className="block text-[10px] font-extrabold uppercase tracking-wider text-sage-900 mb-1"
              >
                Upload Payment Receipt (PNG, JPG, WebP or PDF — Max 4 MB)
              </label>
              <div className="relative border border-dashed border-sage-300 rounded-lg p-2.5 bg-cream-100 hover:bg-sage-50 transition-colors text-center cursor-pointer">
                <input
                  id="modal-receipt"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,.pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                />
                <div className="flex items-center justify-center gap-2">
                  <FiUploadCloud className="text-gold-600 w-4 h-4 flex-shrink-0" />
                  {fileName ? (
                    <span className="text-xs font-extrabold text-sage-900 flex items-center gap-1 truncate">
                      <FiFileText /> {fileName}
                    </span>
                  ) : (
                    <span className="text-xs font-extrabold text-sage-900">
                      Click to upload payment receipt (optional)
                    </span>
                  )}
                </div>
              </div>
              {fileError && (
                <p className="text-[11px] font-bold text-red-700 mt-1">{fileError}</p>
              )}
              <p className="text-[10px] text-sage-700 font-medium mt-1">
                Receipts are used solely to verify your tuition payment and are handled under our{" "}
                <Link href="/privacy-policy" onClick={onClose} className="underline font-bold">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div>
              <label
                htmlFor="modal-message"
                className="block text-[10px] font-extrabold uppercase tracking-wider text-sage-900 mb-1"
              >
                Preferred Schedule / Notes
              </label>
              <textarea
                id="modal-message"
                name="message"
                rows={2}
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your confirmed days, time zone, or payment reference note..."
                className="w-full px-3 py-2 rounded-lg bg-cream-100 border border-sage-300 text-xs font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3 rounded-full bg-sage-700 text-cream-50 font-extrabold text-sm hover:bg-sage-800 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 border border-sage-600 disabled:opacity-50 cursor-pointer"
            >
              <FiSend className="w-4 h-4 text-gold-400" />
              <span>
                {status === "loading" ? "Submitting..." : "Send Payment Confirmation"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

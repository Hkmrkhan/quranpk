"use client";

import { useState } from "react";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { PROGRAMS, SITE_CONFIG } from "@/data/site";

interface ContactFormProps {
  initialCourse?: string;
}

export default function ContactForm({ initialCourse = PROGRAMS[1].optionValue }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: initialCourse,
    message: "",
    website: "", // Honeypot
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          formType: "trial_inquiry",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setResponseMsg(
          data.message ||
            "Thank you! Hafiz Huzaifa will reply within 24 hours to arrange your free trial class."
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          course: formData.course,
          message: "",
          website: "",
        });
      } else {
        setStatus("error");
        setResponseMsg(data.error || "Failed to submit request.");
      }
    } catch {
      setStatus("error");
      setResponseMsg("An error occurred. Please check your connection or message us on WhatsApp.");
    }
  };

  return (
    <div className="bg-cream-50 p-8 sm:p-10 rounded-3xl border border-sage-300 shadow-md">
      <h2 className="font-serif text-2xl font-bold text-sage-900 mb-2">
        Book Free Trial / Send Inquiry
      </h2>
      <p className="text-xs sm:text-sm text-sage-800 font-medium mb-6">
        {SITE_CONFIG.teacherName} will respond within 24 hours to confirm your preferred trial time.
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mb-6 p-4 rounded-xl bg-sage-100 border border-sage-300 text-sage-900 text-sm flex items-start gap-3"
        >
          <FiCheckCircle className="text-sage-700 w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold">Request Sent Successfully!</p>
            <p className="text-xs mt-1 text-sage-800 font-medium">{responseMsg}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
        >
          <FiAlertCircle className="text-red-600 w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold">Submission Error</p>
            <p className="text-xs mt-1 text-red-800 font-medium">{responseMsg}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
            >
              Your Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Zakariya Ahmad"
              className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
            >
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
            >
              WhatsApp / Phone Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+44 7700 900000"
              className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
            />
          </div>

          <div>
            <label
              htmlFor="contact-course"
              className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
            >
              Interested Program
            </label>
            <select
              id="contact-course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-extrabold text-sage-900 focus:outline-none focus:ring-2 focus:ring-sage-700"
            >
              {PROGRAMS.map((program) => (
                <option key={program.id} value={program.optionValue}>
                  {program.optionValue}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
          >
            Your Message or Preferred Timezone *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Please share preferred days, student age, language (English/Urdu), and learning goals..."
            className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-4 rounded-full bg-sage-700 text-cream-50 font-extrabold text-sm hover:bg-sage-800 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 border border-sage-600 disabled:opacity-50 cursor-pointer"
        >
          <FiSend className="w-4 h-4 text-gold-400" />
          <span>{status === "loading" ? "Submitting..." : "Request Free Trial Class"}</span>
        </button>
      </form>
    </div>
  );
}

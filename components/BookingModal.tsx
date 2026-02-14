"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBookingModal } from "@/context/BookingModalContext";

const SERVICE_CATEGORIES = [
  "Bridal Makeup",
  "Party Makeup",
  "Light Makeup",
  "Airbrush Makeup",
  "Hair Styling",
  "Facial / Skin Treatment",
  "Nail Services",
];

type FormState = "form" | "success" | "error";

export default function BookingModal() {
  const { isOpen, closeModal } = useBookingModal();
  const [status, setStatus] = useState<FormState>("form");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    service: "",
    preferredDate: "",
    preferredTime: "",
    additionalNotes: "",
  });

  const resetForm = () => {
    setFormData({
      fullName: "",
      mobile: "",
      email: "",
      service: "",
      preferredDate: "",
      preferredTime: "",
      additionalNotes: "",
    });
    setStatus("form");
    setErrorMsg("");
  };

  const handleClose = () => {
    closeModal();
    setTimeout(resetForm, 300);
  };

  const validate = () => {
    if (!formData.fullName.trim()) return "Please enter your full name.";
    if (!formData.mobile.trim()) return "Please enter your mobile number.";
    if (!formData.email.trim()) return "Please enter your email address.";
    if (!formData.service) return "Please select a service category.";
    if (!formData.preferredDate) return "Please select your preferred date.";
    if (!formData.preferredTime) return "Please select your preferred time.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/send-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.mobile,
          email: formData.email,
          service: formData.service,
          date: formData.preferredDate,
          time: formData.preferredTime,
          notes: formData.additionalNotes || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("success");
      setFormData({
        fullName: "",
        mobile: "",
        email: "",
        service: "",
        preferredDate: "",
        preferredTime: "",
        additionalNotes: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed left-1/2 top-1/2 z-[101] w-[95%] max-w-lg -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-sm bg-[#1a1818] border border-[#f5f0eb]/10 shadow-2xl"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-heading text-2xl text-[#f5f0eb]">Book Appointment</h2>
                <button
                  onClick={handleClose}
                  className="p-2 text-[#f5f0eb]/70 hover:text-[#f5f0eb] rounded-full hover:bg-[#f5f0eb]/10 transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {status === "form" && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="fullName" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="mobile" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      required
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none"
                      placeholder="+91 98974 54548"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                      Service Category *
                    </label>
                    <select
                      id="service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] focus:border-[#e8b4b8] focus:outline-none"
                    >
                      <option value="">Select a service</option>
                      {SERVICE_CATEGORIES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="preferredDate" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        id="preferredDate"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] focus:border-[#e8b4b8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="preferredTime" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        id="preferredTime"
                        required
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] focus:border-[#e8b4b8] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="additionalNotes" className="block text-[#f5f0eb]/90 text-sm font-medium mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      id="additionalNotes"
                      rows={3}
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none resize-none"
                      placeholder="Any special requests or notes..."
                    />
                  </div>
                  {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-[#e8b4b8] text-[#1a1818] px-6 py-3 font-semibold rounded-sm hover:bg-[#d4a0a5] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? "Submitting..." : "Submit Booking"}
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-6 py-3 border border-[#f5f0eb]/30 text-[#f5f0eb] rounded-sm hover:bg-[#f5f0eb]/5 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#e8b4b8]/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#e8b4b8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-xl text-[#f5f0eb] mb-2">Booking Request Sent!</h3>
                  <p className="text-[#f5f0eb]/80 mb-6">
                    We&apos;ll confirm your appointment shortly. You may also receive a call from us.
                  </p>
                  <button
                    onClick={handleClose}
                    className="bg-[#e8b4b8] text-[#1a1818] px-6 py-3 font-semibold rounded-sm hover:bg-[#d4a0a5] transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-xl text-[#f5f0eb] mb-2">Something went wrong</h3>
                  <p className="text-[#f5f0eb]/80 mb-6">{errorMsg}</p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => setStatus("form")}
                      className="bg-[#e8b4b8] text-[#1a1818] px-6 py-3 font-semibold rounded-sm hover:bg-[#d4a0a5] transition-colors"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={handleClose}
                      className="px-6 py-3 border border-[#f5f0eb]/30 text-[#f5f0eb] rounded-sm hover:bg-[#f5f0eb]/5 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

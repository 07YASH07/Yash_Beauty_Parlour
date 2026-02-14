"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import BookAppointmentButton from "./BookAppointmentButton";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, open WhatsApp with pre-filled message. Can be connected to API later.
    const text = `Hi, I have an inquiry.\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/919897454548?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <p className="text-[#f5f0eb]/80 text-sm">For appointments, use the booking form:</p>
        <BookAppointmentButton className="!px-4 !py-2 !text-sm">Book Appointment</BookAppointmentButton>
      </div>
      <motion.form
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <label htmlFor="contact-name" className="block text-[#f5f0eb]/90 font-medium mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="contact-name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none transition-colors"
            placeholder="Enter your name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-[#f5f0eb]/90 font-medium mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="contact-email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none transition-colors"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-[#f5f0eb]/90 font-medium mb-2">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 bg-[#0f0d0d] border border-[#f5f0eb]/20 rounded-sm text-[#f5f0eb] placeholder-[#f5f0eb]/40 focus:border-[#e8b4b8] focus:outline-none transition-colors resize-none"
            placeholder="Your message..."
          />
        </div>
        {sent && <p className="text-[#e8b4b8] text-sm">Opening WhatsApp to send your message...</p>}
        <button
          type="submit"
          className="w-full bg-[#e8b4b8] text-[#1a1818] px-6 py-4 font-semibold rounded-sm hover:bg-[#d4a0a5] transition-colors hover:scale-[1.02] active:scale-[0.98]"
        >
          Send Message
        </button>
      </motion.form>
    </div>
  );
}

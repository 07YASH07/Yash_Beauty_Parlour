"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";

const businessHours = [
  { day: "Monday - Saturday", time: "9:00 AM - 8:00 PM" },
  { day: "Sunday", time: "10:00 AM - 6:00 PM" },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-heading text-4xl md:text-5xl text-[#f5f0eb] mb-4">
              Get In Touch
            </h1>
            <p className="text-[#f5f0eb]/80 text-lg max-w-2xl mx-auto">
              Book your appointment and experience luxury beauty at Yash Beauty Parlour.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-[#0f0d0d]/50 border border-[#f5f0eb]/10 rounded-sm p-8 md:p-10"
            >
              <h2 className="font-heading text-2xl text-[#f5f0eb] mb-6">Get In Touch</h2>
              <ContactForm />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-10"
            >
              {/* Click to Call */}
              <div className="p-8 bg-[#0f0d0d]/50 border border-[#f5f0eb]/10 rounded-sm">
                <h3 className="font-heading text-xl text-[#f5f0eb] mb-4">Call Us</h3>
                <a
                  href="tel:+919897454548"
                  className="text-2xl md:text-3xl text-[#e8b4b8] font-semibold hover:text-[#d4a0a5] transition-colors"
                >
                  +91 98974 54548
                </a>
                <p className="text-[#f5f0eb]/70 mt-2 text-sm">Click to call directly</p>
              </div>

              {/* Business Hours */}
              <div className="p-8 bg-[#0f0d0d]/50 border border-[#f5f0eb]/10 rounded-sm">
                <h3 className="font-heading text-xl text-[#f5f0eb] mb-4">Business Hours</h3>
                <ul className="space-y-3">
                  {businessHours.map((item, i) => (
                    <li key={i} className="flex justify-between text-[#f5f0eb]/90">
                      <span>{item.day}</span>
                      <span className="text-[#c9b896]">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location */}
              <div className="p-8 bg-[#0f0d0d]/50 border border-[#f5f0eb]/10 rounded-sm">
                <h3 className="font-heading text-xl text-[#f5f0eb] mb-4">Location</h3>
                <p className="text-[#f5f0eb]/90">Bareilly, Uttar Pradesh, India</p>
                <p className="text-[#f5f0eb]/70 text-sm mt-2">Visit us for a personalized beauty experience</p>
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-sm overflow-hidden border border-[#f5f0eb]/10 h-80 md:h-96"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3484.785302059!2d79.4153!3d28.3670!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a00027d8c00001%3A0x9c00000000000000!2sBareilly%2C%20Uttar%20Pradesh%2C%20India!5e0!3m2!1sen!2sin!4v1707000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Yash Beauty Parlour Location"
              className="grayscale opacity-90"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

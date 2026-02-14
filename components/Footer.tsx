"use client";

import Link from "next/link";
import { useBookingModal } from "@/context/BookingModalContext";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const { openModal } = useBookingModal();

  return (
    <footer className="bg-[#0f0d0d] border-t border-[#f5f0eb]/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-heading text-3xl font-semibold text-[#f5f0eb] mb-4">Yash Beauty Parlour</h3>
            <p className="text-[#f5f0eb]/80 max-w-md mb-4 font-light">
              32+ years of beauty expertise in Bareilly, Uttar Pradesh. Where luxury meets tradition, and every visit transforms you.
            </p>
            <p className="text-[#e8b4b8] font-medium">Bareilly, Uttar Pradesh, India</p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-[#f5f0eb] mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#f5f0eb]/70 hover:text-[#e8b4b8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-[#f5f0eb] mb-4">Contact</h4>
            <a href="tel:+919897454548" className="text-[#f5f0eb]/70 hover:text-[#e8b4b8] block mb-2 transition-colors">
              +91 98974 54548
            </a>
            <button
              onClick={openModal}
              className="text-[#e8b4b8] font-medium hover:underline text-left"
            >
              Book Appointment
            </button>
          </div>
        </div>

        <div className="border-t border-[#f5f0eb]/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#f5f0eb]/60 text-sm">© {new Date().getFullYear()} Yash Beauty Parlour. All rights reserved.</p>
          <p className="text-[#c9b896]/80 text-sm">Best Beauty Parlour in Bareilly | Bridal & Airbrush Makeup Specialists</p>
        </div>
      </div>
    </footer>
  );
}

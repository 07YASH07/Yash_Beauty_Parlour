"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import TestimonialCard from "./TestimonialCard";

interface Testimonial {
  quote: string;
  author: string;
  rating?: number;
}

export default function TestimonialsSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [testimonials.length]);

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <TestimonialCard {...testimonials[current]} index={0} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? "bg-[#e8b4b8] w-6" : "bg-[#f5f0eb]/40 hover:bg-[#f5f0eb]/60"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
      <div className="text-center mt-8">
        <Link
          href="/testimonials"
          className="inline-block text-[#e8b4b8] font-medium hover:underline"
        >
          View All Testimonials →
        </Link>
      </div>
    </div>
  );
}

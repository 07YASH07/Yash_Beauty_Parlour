"use client";

import { motion } from "framer-motion";
import TestimonialCard from "@/components/TestimonialCard";

const testimonials = [
  {
    quote: "The bridal makeup was absolutely stunning. They understood exactly what I wanted and made me feel like a queen on my wedding day.",
    author: "Priya S.",
    rating: 5,
  },
  {
    quote: "32 years of expertise shows in every visit. The skin treatments have transformed my complexion. Highly recommend!",
    author: "Anjali M.",
    rating: 5,
  },
  {
    quote: "From the ambiance to the services, everything speaks luxury. Yash Beauty Parlour is the best in Bareilly.",
    author: "Neha K.",
    rating: 5,
  },
  {
    quote: "The airbrush makeup lasted all day through my wedding celebrations. Flawless finish and professional service.",
    author: "Ritu M.",
    rating: 5,
  },
  {
    quote: "Hema ma'am and her team are wonderful. The hair spa treatment revived my damaged hair. Will definitely return!",
    author: "Sneha P.",
    rating: 5,
  },
  {
    quote: "Best beauty parlour in Bareilly. Clean, hygienic, and the staff is so skilled. Love the bridal packages.",
    author: "Kavita R.",
    rating: 5,
  },
];

export default function TestimonialsPage() {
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
              Client Reviews
            </h1>
            <p className="text-[#f5f0eb]/80 text-lg max-w-2xl mx-auto">
              Hear from our cherished clients about their experience at Yash Beauty Parlour.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

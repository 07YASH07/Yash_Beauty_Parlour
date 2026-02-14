"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";
import TestimonialsSlider from "@/components/TestimonialsSlider";
import BookAppointmentButton from "@/components/BookAppointmentButton";

const services = [
  {
    title: "Bridal Makeup",
    description: "Timeless bridal beauty crafted with precision. Your special day deserves flawless elegance.",
    image: "/bridal-hero-closeup.png",
  },
  {
    title: "Airbrush Makeup",
    description: "Flawless, long-lasting coverage with professional airbrush techniques.",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
  },
  {
    title: "Hair Styling",
    description: "Luxurious hair care and styling. From haircuts to hair spa treatments.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
  },
  {
    title: "Skin & Nail Services",
    description: "Revitalizing facials, cleanup, detan, manicure, pedicure & nail art.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
];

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
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/bridal-hero-closeup.png"
            alt="Bridal Makeup by Yash Beauty Parlour in Bareilly"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#1a1818]/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#e8b4b8] font-medium tracking-[0.3em] uppercase text-sm mb-4"
          >
            32+ Years of Beauty Expertise
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-semibold text-[#f5f0eb] leading-tight mb-6"
          >
            Luxury Beauty, Refined Elegance
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#f5f0eb]/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
          >
            Enhance your natural beauty with expert care. Where tradition meets modernity in the heart of Bareilly.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <BookAppointmentButton />
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl lg:text-5xl text-center text-[#f5f0eb] mb-16"
          >
            Premium Beauty Services, Curated For You
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block text-[#e8b4b8] font-medium hover:underline"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-24 px-6 bg-[#f5f0eb]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-2xl md:text-4xl text-[#1a1818] italic leading-relaxed mb-8"
          >
            &ldquo;Beauty is not in the face; beauty is a light in the heart.&rdquo;
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#1a1818]/80 text-lg mb-10"
          >
            At Yash Beauty Parlour, we believe in enhancing your natural radiance with expert techniques, premium products, and unparalleled hygiene standards. With over 32 years of dedication to the art of beauty, we bring you services that combine tradition with innovation—right here in Bareilly.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <BookAppointmentButton variant="dark">Book Now</BookAppointmentButton>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Preview Slider */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl text-center text-[#f5f0eb] mb-16"
          >
            What Our Clients Say
          </motion.h2>
          <TestimonialsSlider testimonials={testimonials} />
        </div>
      </section>
    </>
  );
}

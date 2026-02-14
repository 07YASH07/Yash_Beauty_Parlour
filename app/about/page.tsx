"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import BookAppointmentButton from "@/components/BookAppointmentButton";

const galleryImages = [
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
  "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
];

const whyChooseUs = [
  {
    title: "32+ Years Expertise",
    description: "Decades of experience delivering exceptional beauty services with trusted techniques.",
  },
  {
    title: "Premium Products",
    description: "We use only high-quality, trusted brands for your safety and best results.",
  },
  {
    title: "Hygiene First",
    description: "Impeccable cleanliness and sanitization in every service we offer.",
  },
  {
    title: "Personalized Care",
    description: "Tailored treatments to suit your unique beauty needs and preferences.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Owner Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl md:text-5xl text-[#f5f0eb] mb-12 text-center"
          >
            Meet the Expert Behind Yash Beauty Parlour
          </motion.h1>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/5] overflow-hidden rounded-sm"
            >
              <Image
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80"
                alt="Hema - Owner, Yash Beauty Parlour"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-[#f5f0eb]/90 text-lg leading-relaxed mb-6">
                With over 32 years of passionate dedication to the art of beauty, <strong className="text-[#e8b4b8]">Hema</strong> has built Yash Beauty Parlour into Bareilly&apos;s most trusted name in premium salon services.
              </p>
              <p className="text-[#f5f0eb]/90 text-lg leading-relaxed mb-6">
                From bridal transformations to everyday glamour, we believe in enhancing your natural beauty with expertise, care, and an unwavering commitment to quality. Every client leaves feeling confident, refreshed, and beautiful.
              </p>
              <BookAppointmentButton>Book Your Visit</BookAppointmentButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Salon Gallery */}
      <section className="py-24 px-6 bg-[#0f0d0d]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl text-[#f5f0eb] mb-12 text-center"
          >
            Our Salon Interior
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square relative overflow-hidden rounded-sm group"
              >
                <Image
                  src={src}
                  alt={`Salon interior ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl text-[#f5f0eb] mb-16 text-center"
          >
            Why Choose Us
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 border border-[#f5f0eb]/10 rounded-sm hover:border-[#e8b4b8]/30 transition-colors"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#e8b4b8]/20 flex items-center justify-center">
                  <span className="text-[#e8b4b8] font-heading text-xl">{i + 1}</span>
                </div>
                <h3 className="font-heading text-xl text-[#f5f0eb] mb-2">{item.title}</h3>
                <p className="text-[#f5f0eb]/70 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

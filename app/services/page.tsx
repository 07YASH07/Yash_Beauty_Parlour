"use client";

import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";

const serviceCategories = [
  {
    category: "Makeup Services",
    services: [
      {
        title: "Bridal Makeup",
        description: "Complete bridal makeup package for your wedding day. Timeless elegance crafted with precision.",
        image: "/bridal-hero-closeup.png",
        price: "Price on request",
      },
      {
        title: "Airbrush Makeup",
        description: "Flawless, long-lasting coverage with professional airbrush techniques. Perfect for special occasions.",
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Party Makeup",
        description: "Glamorous looks for parties and events. Stand out with stunning party makeup.",
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Light Makeup",
        description: "Subtle, everyday glamour for any occasion. Enhance your natural beauty.",
        image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&q=80",
        price: "Price on request",
      },
    ],
  },
  {
    category: "Hair Services",
    services: [
      {
        title: "Haircut",
        description: "Precision cuts tailored to your face shape and style. Classic and modern looks.",
        image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Hair Spa",
        description: "Nourishing hair spa treatments for healthy, lustrous, and revitalized hair.",
        image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Hair Styling",
        description: "Elegant updos, flowing styles, and professional styling for every occasion.",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
        price: "Price on request",
      },
    ],
  },
  {
    category: "Skin Services",
    services: [
      {
        title: "Facial",
        description: "Revitalizing facials for glowing, refreshed skin. Professional skincare treatments.",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Cleanup",
        description: "Deep cleansing for fresh, clear skin. Remove impurities and rejuvenate.",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Detan",
        description: "Specialized detan treatments to restore your skin&apos;s natural glow.",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
        price: "Price on request",
      },
    ],
  },
  {
    category: "Nail Services",
    services: [
      {
        title: "Manicure",
        description: "Classic and gel manicures for polished, beautiful nails.",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Pedicure",
        description: "Luxurious foot care and nail artistry for your hands and feet.",
        image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80",
        price: "Price on request",
      },
      {
        title: "Nail Art",
        description: "Creative designs and statement nail art for a unique look.",
        image: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=800&q=80",
        price: "Price on request",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="font-heading text-4xl md:text-5xl text-[#f5f0eb] mb-4">
              Our Services
            </h1>
            <p className="text-[#f5f0eb]/80 text-lg max-w-2xl mx-auto">
              Premium beauty services tailored to bring out your best. Explore our curated offerings.
            </p>
          </motion.div>

          {serviceCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-24"
            >
              <h2 className="font-heading text-2xl md:text-3xl text-[#e8b4b8] mb-10 border-b border-[#f5f0eb]/20 pb-4">
                {cat.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cat.services.map((service, i) => (
                  <ServiceCard
                    key={i}
                    {...service}
                    index={catIndex * 4 + i}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import GalleryGrid from "@/components/GalleryGrid";

const galleryItems = [
  // Bridal Makeup Samples
  {
    src: "/bridal-hero-closeup.png",
    alt: "Traditional bridal makeup with gold jewelry and red attire",
    category: "Bridal Makeup",
  },
  {
    src: "/gallery-bridal-1.png",
    alt: "Bridal makeup with traditional styling and jewelry",
    category: "Bridal Makeup",
  },
  {
    src: "/gallery-bridal-2.png",
    alt: "Stunning Indian bride in maroon lehenga with intricate gold embroidery, heavy gold and pearl jewelry, and detailed mehndi",
    category: "Bridal Makeup",
  },
  // Airbrush Makeup
  {
    src: "/gallery-airbrush-1.png",
    alt: "Professional airbrush makeup application",
    category: "Airbrush Makeup",
  },
  {
    src: "/air_brush.jpeg",
    alt: "Flawless airbrush makeup finish",
    category: "Airbrush Makeup",
  },
];

export default function GalleryPage() {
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
              Our Gallery
            </h1>
            <p className="text-[#f5f0eb]/80 text-lg max-w-2xl mx-auto">
              Glimpses of bridal makeup, airbrush work, hair styling, and the elegant spaces that define Yash Beauty Parlour.
            </p>
          </motion.div>

          <GalleryGrid items={galleryItems} />
        </div>
      </section>
    </div>
  );
}

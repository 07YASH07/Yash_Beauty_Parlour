"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

interface GalleryGridProps {
  items: GalleryItem[];
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer bg-[#0f0d0d]"
        >
          {!imageErrors.has(index) ? (
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onError={() => handleImageError(index)}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-[#f5f0eb]/40">
              <p className="text-sm">Image not available</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1818]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-[#e8b4b8] text-sm font-medium">{item.category}</p>
            <p className="text-[#f5f0eb] font-heading">{item.alt}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

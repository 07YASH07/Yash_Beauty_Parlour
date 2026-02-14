"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  href?: string;
  price?: string;
  index?: number;
}

export default function ServiceCard({ title, description, image, href = "/services", price, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={href} className="group block overflow-hidden rounded-sm">
        <div className="relative h-72 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1818]/95 via-[#1a1818]/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="font-heading text-2xl font-semibold text-[#f5f0eb] group-hover:text-[#e8b4b8] transition-colors">
              {title}
            </h3>
            <p className="text-[#f5f0eb]/80 text-sm mt-2 line-clamp-2">{description}</p>
            {price && <p className="text-[#c9b896] font-medium mt-2">{price}</p>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

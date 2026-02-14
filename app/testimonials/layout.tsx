import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read reviews from our clients. Yash Beauty Parlour - Best Beauty Parlour in Bareilly. 32+ years of trusted beauty expertise.",
};

export default function TestimonialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

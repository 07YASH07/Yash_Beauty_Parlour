import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore our gallery of bridal transformations, hair makeovers, skin treatments and salon interior. Yash Beauty Parlour - Best Beauty Parlour in Bareilly.",
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

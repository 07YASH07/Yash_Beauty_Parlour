import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the expert behind Yash Beauty Parlour. 32+ years of passion and dedication to beauty in Bareilly. Best Beauty Parlour in Bareilly.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

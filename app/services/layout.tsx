import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Premium beauty services in Bareilly. Bridal makeup, hair styling, skin treatments, nail care. Best Beauty Parlour in Bareilly. Beauty Salon Near Me.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

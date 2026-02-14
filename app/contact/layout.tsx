import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book your appointment at Yash Beauty Parlour, Bareilly. Best Beauty Parlour in Bareilly. Call or WhatsApp to schedule. Beauty Salon Near Me.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

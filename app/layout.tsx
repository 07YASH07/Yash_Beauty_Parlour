import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageTransition from "@/components/PageTransition";
import BookingModal from "@/components/BookingModal";
import { BookingModalProvider } from "@/context/BookingModalContext";

export const metadata: Metadata = {
  title: {
    default: "Yash Beauty Parlour | Best Beauty Parlour in Bareilly | Bridal & Airbrush Makeup",
    template: "%s | Yash Beauty Parlour",
  },
  description:
    "Premium beauty salon in Bareilly, Uttar Pradesh. 32+ years of expertise in bridal makeup, hair styling, skin & facial treatments. Best Beauty Parlour in Bareilly. Beauty Salon Near Me.",
  keywords: [
    "Best Beauty Parlour in Bareilly",
    "Bridal Makeup in Bareilly",
    "Airbrush Makeup in Bareilly",
    "Beauty Salon Near Me",
    "Hair styling Bareilly",
    "Skin treatment Bareilly",
  ],
  openGraph: {
    title: "Yash Beauty Parlour | Luxury Beauty Salon in Bareilly",
    description: "32+ years of expertise in beauty and skincare. Premium bridal makeup, hair, and skin treatments in Bareilly.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#1a1818] text-[#f5f0eb] font-body">
        <BookingModalProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <WhatsAppButton />
          <BookingModal />
        </BookingModalProvider>
      </body>
    </html>
  );
}

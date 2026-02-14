"use client";

import { useBookingModal } from "@/context/BookingModalContext";

interface BookAppointmentButtonProps {
  variant?: "primary" | "dark";
  children?: React.ReactNode;
  className?: string;
}

export default function BookAppointmentButton({
  variant = "primary",
  children = "Book Appointment",
  className = "",
}: BookAppointmentButtonProps) {
  const { openModal } = useBookingModal();
  const base = "inline-block px-8 py-4 font-semibold rounded-sm transition-colors hover:scale-105 active:scale-95 ";
  const styles =
    variant === "dark"
      ? "bg-[#1a1818] text-[#f5f0eb] hover:bg-[#0f0d0d]"
      : "bg-[#e8b4b8] text-[#1a1818] hover:bg-[#d4a0a5]";
  return (
    <button onClick={openModal} className={base + styles + " " + className}>
      {children}
    </button>
  );
}

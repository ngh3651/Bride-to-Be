"use client";

import { createContext, useContext } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import type { Booking } from "@/types";

type BookingContextValue = {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, "id" | "status" | "createdAt">) => Booking;
  cancelBooking: (id: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useLocalStorageState<Booking[]>("dresstour:bookings", []);

  const addBooking = (booking: Omit<Booking, "id" | "status" | "createdAt">) => {
    const newBooking: Booking = {
      ...booking,
      id: `b-${Date.now()}`,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [...prev, newBooking]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b))
    );
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within a BookingProvider");
  return ctx;
}

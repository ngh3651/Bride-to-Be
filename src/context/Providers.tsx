"use client";

import { TourBagProvider } from "@/context/TourBagContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { BookingProvider } from "@/context/BookingContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TourBagProvider>
      <WishlistProvider>
        <BookingProvider>{children}</BookingProvider>
      </WishlistProvider>
    </TourBagProvider>
  );
}

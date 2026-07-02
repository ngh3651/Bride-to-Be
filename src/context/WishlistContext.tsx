"use client";

import { createContext, useContext } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";

type WishlistContextValue = {
  dressIds: string[];
  isWished: (dressId: string) => boolean;
  toggleWish: (dressId: string) => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [dressIds, setDressIds] = useLocalStorageState<string[]>("dresstour:wishlist", []);

  const isWished = (dressId: string) => dressIds.includes(dressId);

  const toggleWish = (dressId: string) => {
    setDressIds((prev) =>
      prev.includes(dressId) ? prev.filter((id) => id !== dressId) : [...prev, dressId]
    );
  };

  return (
    <WishlistContext.Provider value={{ dressIds, isWished, toggleWish }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}

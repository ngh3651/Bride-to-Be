"use client";

import { createContext, useContext, useMemo } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import type { TourBagItem } from "@/types";

type TourBagContextValue = {
  items: TourBagItem[];
  shopCount: number;
  addShop: (shopId: string, dressId?: string) => void;
  removeShop: (shopId: string) => void;
  isInBag: (shopId: string) => boolean;
  addDress: (dressId: string, shopIds: string[]) => void;
  removeDress: (dressId: string) => void;
  isDressInBag: (dressId: string) => boolean;
  removeItem: (shopId: string, dressId?: string) => void;
};

const TourBagContext = createContext<TourBagContextValue | null>(null);

export function TourBagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorageState<TourBagItem[]>("dresstour:tourbag", []);

  const addShop = (shopId: string, dressId?: string) => {
    setItems((prev) => {
      if (prev.some((item) => item.shopId === shopId)) return prev;
      return [...prev, { shopId, dressId }];
    });
  };

  const removeShop = (shopId: string) => {
    setItems((prev) => prev.filter((item) => item.shopId !== shopId));
  };

  const isInBag = (shopId: string) => items.some((item) => item.shopId === shopId);

  const addDress = (dressId: string, shopIds: string[]) => {
    setItems((prev) => {
      const existingPairs = new Set(prev.map((item) => `${item.shopId}:${item.dressId ?? ""}`));
      const newItems = shopIds
        .filter((shopId) => !existingPairs.has(`${shopId}:${dressId}`))
        .map((shopId) => ({ shopId, dressId }));
      return [...prev, ...newItems];
    });
  };

  const removeDress = (dressId: string) => {
    setItems((prev) => prev.filter((item) => item.dressId !== dressId));
  };

  const isDressInBag = (dressId: string) => items.some((item) => item.dressId === dressId);

  const removeItem = (shopId: string, dressId?: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.shopId === shopId && item.dressId === dressId))
    );
  };

  const shopCount = useMemo(() => new Set(items.map((item) => item.shopId)).size, [items]);

  return (
    <TourBagContext.Provider
      value={{
        items,
        shopCount,
        addShop,
        removeShop,
        isInBag,
        addDress,
        removeDress,
        isDressInBag,
        removeItem,
      }}
    >
      {children}
    </TourBagContext.Provider>
  );
}

export function useTourBag() {
  const ctx = useContext(TourBagContext);
  if (!ctx) throw new Error("useTourBag must be used within a TourBagProvider");
  return ctx;
}

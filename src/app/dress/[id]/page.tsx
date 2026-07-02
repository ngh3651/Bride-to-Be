"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { DressImage } from "@/components/DressImage";
import { useTourBag } from "@/context/TourBagContext";
import { useWishlist } from "@/context/WishlistContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

export default function DressDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dress = dresses.find((d) => d.id === id);

  const { items, addDress, removeDress, removeItem } = useTourBag();
  const { isWished, toggleWish } = useWishlist();
  const [toast, setToast] = useState<string | null>(null);

  if (!dress) {
    return (
      <div className="p-6">
        <p className="text-sm text-zinc-500">드레스를 찾을 수 없어요.</p>
      </div>
    );
  }

  const relatedShops = shops
    .filter((shop) => dress.shopIds.includes(shop.id))
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const wished = isWished(dress.id);

  const isShopInBag = (shopId: string) =>
    items.some((item) => item.shopId === shopId && item.dressId === dress.id);

  const allShopsInBag = relatedShops.every((shop) => isShopInBag(shop.id));

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1800);
  };

  const handleToggleShop = (shopId: string) => {
    if (isShopInBag(shopId)) {
      removeItem(shopId, dress.id);
    } else {
      addDress(dress.id, [shopId]);
    }
  };

  const handleToggleAll = () => {
    if (allShopsInBag) {
      removeDress(dress.id);
      showToast("투어백에서 뺐어요");
    } else {
      addDress(dress.id, dress.shopIds);
      showToast("투어백에 담았어요");
    }
  };

  return (
    <div className="lg:mx-auto lg:max-w-screen-xl lg:px-8 lg:py-6">
      <div className="flex flex-col lg:grid lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="relative lg:sticky lg:top-24">
          <DressImage src={dress.image} alt={dress.name} className="lg:max-h-[65vh]" />
          <button
            type="button"
            onClick={() => toggleWish(dress.id)}
            aria-label="찜하기"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg"
          >
            {wished ? "❤️" : "🤍"}
          </button>
        </div>

        <div className="flex flex-col">
          <div className="flex flex-col gap-2 p-4 sm:px-6 lg:p-0">
            <span className="w-fit rounded-full bg-blush px-2 py-0.5 text-[11px] text-accent">
              {dress.style}
            </span>
            <h1 className="font-serif text-xl text-foreground lg:text-3xl">{dress.name}</h1>
            <p className="text-lg font-semibold text-accent lg:text-xl">
              {dress.price.toLocaleString()}원~
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-black/5 p-4 sm:px-6 lg:mt-6 lg:border-t lg:p-0 lg:pt-6">
            <h2 className="text-sm font-semibold text-foreground">
              보유 샵 ({relatedShops.length})
            </h2>
            <div className="flex flex-col gap-2">
              {relatedShops.map((shop) => {
                const shopInBag = isShopInBag(shop.id);
                return (
                  <div
                    key={shop.id}
                    className="flex flex-col gap-1 rounded-xl border border-black/5 bg-white p-3"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{shop.name}</p>
                      <span className="text-xs text-foreground/60">{shop.distanceKm}km</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-foreground/50">
                        {shop.priceRange.min.toLocaleString()}~{shop.priceRange.max.toLocaleString()}원
                      </p>
                      <button
                        type="button"
                        onClick={() => handleToggleShop(shop.id)}
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          shopInBag ? "bg-blush text-accent" : "bg-accent text-white"
                        }`}
                      >
                        {shopInBag ? "담김 ✓" : "담기"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="sticky bottom-0 flex flex-col gap-2 border-t border-black/5 bg-white/95 p-4 backdrop-blur sm:px-6 lg:static lg:mt-6 lg:border-t-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            {toast && (
              <div className="w-full rounded-lg bg-foreground/90 px-3 py-2 text-center text-xs text-white">
                {toast}
              </div>
            )}
            <button
              type="button"
              onClick={handleToggleAll}
              className={`w-full rounded-full py-3 text-sm font-semibold ${
                allShopsInBag ? "bg-blush text-accent" : "bg-accent text-white"
              }`}
            >
              {allShopsInBag ? "전체 담김 ✓ (탭하면 전체 제거)" : "전체 담기"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useParams } from "next/navigation";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { DressCard } from "@/components/DressCard";
import { useTourBag } from "@/context/TourBagContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

export default function ShopDetailPage() {
  const { id } = useParams<{ id: string }>();
  const shop = shops.find((s) => s.id === id);

  const { isInBag, addShop, removeShop } = useTourBag();

  if (!shop) {
    return (
      <div className="p-6">
        <p className="text-sm text-zinc-500">샵을 찾을 수 없어요.</p>
      </div>
    );
  }

  const shopDresses = shop.dressIds
    .map((dressId) => dresses.find((d) => d.id === dressId))
    .filter((d): d is Dress => Boolean(d));

  const inBag = isInBag(shop.id);

  const handleToggleBag = () => {
    if (inBag) {
      removeShop(shop.id);
    } else {
      addShop(shop.id);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-2 p-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-xl text-foreground lg:text-2xl">{shop.name}</h1>
        <p className="text-xs text-foreground/50">{shop.address}</p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-foreground/60">{shop.distanceKm}km</span>
          <span className="text-sm font-semibold text-accent">
            {shop.priceRange.min.toLocaleString()}~{shop.priceRange.max.toLocaleString()}원
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-black/5 p-4 sm:px-6 lg:px-8">
        <h2 className="text-sm font-semibold text-foreground">
          보유 드레스 ({shopDresses.length})
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
          {shopDresses.map((dress) => (
            <DressCard key={dress.id} dress={dress} />
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-black/5 bg-white/95 p-4 backdrop-blur sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleToggleBag}
          className={`w-full rounded-full py-3 text-sm font-semibold sm:mx-auto sm:block sm:max-w-sm ${
            inBag ? "bg-blush text-accent" : "bg-accent text-white"
          }`}
        >
          {inBag ? "담김 ✓ (탭하면 제거)" : "투어백 담기"}
        </button>
      </div>
    </div>
  );
}

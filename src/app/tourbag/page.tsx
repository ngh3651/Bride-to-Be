"use client";

import Image from "next/image";
import Link from "next/link";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { useTourBag } from "@/context/TourBagContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

type ShopGroup = {
  shop: Shop;
  dresses: Dress[];
};

export default function TourBagPage() {
  const { items, removeItem } = useTourBag();

  const groups: ShopGroup[] = shops
    .filter((shop) => items.some((item) => item.shopId === shop.id))
    .map((shop) => {
      const groupDresses = items
        .filter((item) => item.shopId === shop.id && item.dressId)
        .map((item) => dresses.find((d) => d.id === item.dressId))
        .filter((d): d is Dress => Boolean(d));
      return { shop, dresses: groupDresses };
    })
    .sort((a, b) => a.shop.distanceKm - b.shop.distanceKm);

  if (groups.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-foreground/60">아직 담은 샵이 없어요</p>
        <Link
          href="/"
          className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white"
        >
          드레스 구경하러 가기
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 p-4 sm:px-6 lg:mx-auto lg:max-w-2xl">
      <h1 className="font-serif text-xl text-foreground lg:text-2xl">투어백</h1>
      {groups.map(({ shop, dresses: shopDresses }) => (
        <div
          key={shop.id}
          className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold text-foreground">{shop.name}</p>
              <p className="text-xs text-foreground/50">
                {shop.priceRange.min.toLocaleString()}~{shop.priceRange.max.toLocaleString()}원
              </p>
            </div>
            <span className="text-xs text-foreground/60">{shop.distanceKm}km</span>
          </div>

          {shopDresses.length > 0 && (
            <div className="flex gap-2 overflow-x-auto">
              {shopDresses.map((dress) => (
                <div
                  key={dress.id}
                  className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-blush-soft"
                >
                  <Image src={dress.image} alt={dress.name} fill unoptimized className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeItem(shop.id, dress.id)}
                    aria-label={`${dress.name} 투어백에서 제거`}
                    className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/60 text-[10px] leading-none text-white"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <Link
            href={`/booking/${shop.id}`}
            className="w-full rounded-full bg-accent py-2 text-center text-sm font-semibold text-white"
          >
            피팅 예약
          </Link>
        </div>
      ))}
    </div>
  );
}

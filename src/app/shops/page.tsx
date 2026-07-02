"use client";

import Link from "next/link";
import shopsData from "@/data/shops.json";
import type { Shop } from "@/types";

const shops = (shopsData as Shop[]).slice().sort((a, b) => a.distanceKm - b.distanceKm);

export default function ShopsPage() {
  return (
    <div className="flex flex-col gap-3 p-4 sm:px-6 lg:px-8">
      <header className="pb-1 lg:pt-4">
        <h1 className="font-serif text-2xl text-foreground lg:text-3xl">샵 둘러보기</h1>
        <p className="mt-1 text-sm text-foreground/60">가까운 샵부터 확인해보세요</p>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
        {shops.map((shop) => (
          <Link
            key={shop.id}
            href={`/shops/${shop.id}`}
            className="flex flex-col gap-1 rounded-2xl border border-black/5 bg-white p-4"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold text-foreground">{shop.name}</p>
              <span className="text-xs text-foreground/60">{shop.distanceKm}km</span>
            </div>
            <p className="text-sm font-medium text-accent">
              {shop.priceRange.min.toLocaleString()}~{shop.priceRange.max.toLocaleString()}원
            </p>
            <p className="text-xs text-foreground/50">보유 드레스 {shop.dressIds.length}벌</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import dressesData from "@/data/dresses.json";
import type { Dress } from "@/types";
import { DressCard } from "@/components/DressCard";
import { useWishlist } from "@/context/WishlistContext";

const dresses = dressesData as Dress[];

export default function WishlistPage() {
  const { dressIds } = useWishlist();

  const wishedDresses = dressIds
    .map((id) => dresses.find((d) => d.id === id))
    .filter((d): d is Dress => Boolean(d));

  if (wishedDresses.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-foreground/60">찜한 드레스가 없어요</p>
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
    <div className="flex flex-col gap-3 p-4 sm:px-6 lg:px-8">
      <h1 className="font-serif text-xl text-foreground lg:text-2xl">찜한 드레스</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
        {wishedDresses.map((dress) => (
          <DressCard key={dress.id} dress={dress} />
        ))}
      </div>
    </div>
  );
}

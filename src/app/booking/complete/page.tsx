"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { useBooking } from "@/context/BookingContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

export default function BookingCompletePage() {
  return (
    <Suspense fallback={null}>
      <BookingCompleteContent />
    </Suspense>
  );
}

function BookingCompleteContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("bookingId");
  const { bookings } = useBooking();
  const booking = bookings.find((b) => b.id === bookingId);

  if (!booking) {
    return (
      <div className="p-6">
        <p className="text-sm text-zinc-500">예약 정보를 찾을 수 없어요.</p>
      </div>
    );
  }

  const shop = shops.find((s) => s.id === booking.shopId);
  const bookedDresses = booking.dressIds
    .map((id) => dresses.find((d) => d.id === id))
    .filter((d): d is Dress => Boolean(d));

  return (
    <div className="flex flex-1 flex-col items-center gap-6 p-6 text-center lg:mx-auto lg:max-w-lg">
      <div className="flex flex-col items-center gap-2 pt-8">
        <span className="text-3xl">🎉</span>
        <h1 className="font-serif text-xl text-foreground">예약이 확정됐어요</h1>
      </div>

      <div className="flex w-full flex-col gap-2 rounded-2xl border border-black/5 bg-white p-4 text-left">
        <div className="flex justify-between">
          <span className="text-xs text-foreground/50">샵</span>
          <span className="text-sm font-medium text-foreground">{shop?.name ?? "-"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-foreground/50">일시</span>
          <span className="text-sm font-medium text-foreground">
            {booking.day} {booking.time}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-foreground/50">드레스</span>
          <span className="text-sm font-medium text-foreground">
            {bookedDresses.length > 0
              ? bookedDresses.map((d) => d.name).join(", ")
              : "-"}
          </span>
        </div>
        {shop && (
          <div className="flex justify-between">
            <span className="text-xs text-foreground/50">예상 대여가</span>
            <span className="text-sm font-medium text-accent">
              {shop.priceRange.min.toLocaleString()}~{shop.priceRange.max.toLocaleString()}원
            </span>
          </div>
        )}
      </div>

      <Link
        href="/my/bookings"
        className="w-full rounded-full bg-accent py-3 text-center text-sm font-semibold text-white"
      >
        예약 내역 보기
      </Link>
    </div>
  );
}

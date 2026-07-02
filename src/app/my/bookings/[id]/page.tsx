"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { useBooking } from "@/context/BookingContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { bookings, cancelBooking } = useBooking();
  const [showConfirm, setShowConfirm] = useState(false);

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <div className="p-6">
        <p className="text-sm text-zinc-500">예약 정보를 찾을 수 없어요.</p>
      </div>
    );
  }

  const shop = shops.find((s) => s.id === booking.shopId);
  const bookedDresses = booking.dressIds
    .map((dressId) => dresses.find((d) => d.id === dressId))
    .filter((d): d is Dress => Boolean(d));

  const handleCancelConfirm = () => {
    cancelBooking(booking.id);
    setShowConfirm(false);
    router.push("/my/bookings");
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:px-6 lg:mx-auto lg:max-w-2xl">
      <h1 className="font-serif text-xl text-foreground lg:text-2xl">예약 상세</h1>

      <div className="flex flex-col gap-2 rounded-2xl border border-black/5 bg-white p-4">
        <div className="flex justify-between">
          <span className="text-xs text-foreground/50">샵</span>
          <span className="text-sm font-medium text-foreground">{shop?.name ?? "-"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-foreground/50">거리</span>
          <span className="text-sm font-medium text-foreground">
            {shop ? `${shop.distanceKm}km` : "-"}
          </span>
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
            {bookedDresses.length > 0 ? bookedDresses.map((d) => d.name).join(", ") : "-"}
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

      {booking.status === "confirmed" ? (
        <button
          type="button"
          onClick={() => setShowConfirm(true)}
          className="w-full rounded-full border border-accent py-3 text-sm font-semibold text-accent"
        >
          예약 취소
        </button>
      ) : (
        <p className="text-center text-sm text-foreground/50">취소된 예약이에요</p>
      )}

      {showConfirm && (
        <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/40 sm:items-center">
          <div className="w-full max-w-md rounded-t-2xl bg-white p-5 sm:rounded-2xl">
            <p className="mb-4 text-center text-sm text-foreground">예약을 취소하시겠어요?</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="flex-1 rounded-full border border-black/10 py-2 text-sm text-foreground/70"
              >
                아니오
              </button>
              <button
                type="button"
                onClick={handleCancelConfirm}
                className="flex-1 rounded-full bg-accent py-2 text-sm font-semibold text-white"
              >
                취소하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

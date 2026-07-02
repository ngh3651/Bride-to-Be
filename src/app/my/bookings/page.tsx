"use client";

import Link from "next/link";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { useBooking } from "@/context/BookingContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

export default function MyBookingsPage() {
  const { bookings } = useBooking();

  const confirmedBookings = bookings
    .filter((b) => b.status === "confirmed")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (confirmedBookings.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-foreground/60">예약 내역이 없어요</p>
        <Link
          href="/tourbag"
          className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white"
        >
          투어백 가기
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 p-4 sm:px-6 lg:mx-auto lg:max-w-2xl">
      <h1 className="font-serif text-xl text-foreground lg:text-2xl">예약 내역</h1>
      <div className="flex flex-col gap-2">
        {confirmedBookings.map((booking) => {
          const shop = shops.find((s) => s.id === booking.shopId);
          const bookedDresses = booking.dressIds
            .map((id) => dresses.find((d) => d.id === id))
            .filter((d): d is Dress => Boolean(d));

          return (
            <Link
              key={booking.id}
              href={`/my/bookings/${booking.id}`}
              className="flex flex-col gap-1 rounded-2xl border border-black/5 bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">{shop?.name ?? "-"}</p>
                <span className="text-xs text-foreground/60">
                  {booking.day} {booking.time}
                </span>
              </div>
              <p className="text-xs text-foreground/50">
                {bookedDresses.length > 0 ? bookedDresses.map((d) => d.name).join(", ") : "-"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

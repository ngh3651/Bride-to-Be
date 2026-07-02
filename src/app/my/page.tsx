"use client";

import Link from "next/link";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import type { Dress, Shop } from "@/types";
import { DressImage } from "@/components/DressImage";
import { useWishlist } from "@/context/WishlistContext";
import { useBooking } from "@/context/BookingContext";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];

export default function MyPage() {
  const { dressIds } = useWishlist();
  const { bookings } = useBooking();

  const wishedDresses = dressIds
    .map((id) => dresses.find((d) => d.id === id))
    .filter((d): d is Dress => Boolean(d));

  const confirmedBookings = bookings
    .filter((b) => b.status === "confirmed")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="flex flex-col gap-4 p-4 sm:px-6 lg:mx-auto lg:max-w-2xl">
      <h1 className="font-serif text-2xl text-foreground lg:text-3xl">마이페이지</h1>

      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">찜한 드레스</h2>
          <Link href="/my/wishlist" className="text-xs text-accent">
            전체보기
          </Link>
        </div>
        {wishedDresses.length > 0 ? (
          <div className="flex gap-2 overflow-x-auto">
            {wishedDresses.slice(0, 6).map((dress) => (
              <Link
                key={dress.id}
                href={`/dress/${dress.id}`}
                className="w-24 shrink-0 overflow-hidden rounded-xl"
              >
                <DressImage src={dress.image} alt={dress.name} />
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-foreground/50">아직 찜한 드레스가 없어요</p>
        )}
      </section>

      <section className="flex flex-col gap-2 border-t border-black/5 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">예약 내역</h2>
          <Link href="/my/bookings" className="text-xs text-accent">
            전체보기
          </Link>
        </div>
        {confirmedBookings.length > 0 ? (
          <div className="flex flex-col gap-2">
            {confirmedBookings.slice(0, 3).map((booking) => {
              const shop = shops.find((s) => s.id === booking.shopId);
              return (
                <Link
                  key={booking.id}
                  href={`/my/bookings/${booking.id}`}
                  className="flex items-center justify-between rounded-xl border border-black/5 bg-white p-3"
                >
                  <span className="text-sm text-foreground">{shop?.name ?? "-"}</span>
                  <span className="text-xs text-foreground/60">
                    {booking.day} {booking.time}
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-foreground/50">예약 내역이 없어요</p>
        )}
      </section>
    </div>
  );
}

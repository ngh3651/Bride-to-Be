"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import dressesData from "@/data/dresses.json";
import shopsData from "@/data/shops.json";
import slotsData from "@/data/slots.json";
import type { Dress, Shop, SlotTemplate } from "@/types";
import { Chip } from "@/components/Chip";
import { useTourBag } from "@/context/TourBagContext";
import { useBooking } from "@/context/BookingContext";
import { formatSlotDate, getUpcomingDateForDay } from "@/lib/slotDates";

const dresses = dressesData as Dress[];
const shops = shopsData as Shop[];
const slots = slotsData as SlotTemplate;

export default function BookingPage() {
  const { shopId } = useParams<{ shopId: string }>();
  const router = useRouter();
  const { items } = useTourBag();
  const { addBooking } = useBooking();

  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const shop = shops.find((s) => s.id === shopId);

  if (!shop) {
    return (
      <div className="p-6">
        <p className="text-sm text-zinc-500">샵을 찾을 수 없어요.</p>
      </div>
    );
  }

  const bagDresses = items
    .filter((item) => item.shopId === shop.id && item.dressId)
    .map((item) => dresses.find((d) => d.id === item.dressId))
    .filter((d): d is Dress => Boolean(d));

  const orderedDays = slots.days
    .map((day) => ({ day, date: getUpcomingDateForDay(day) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const canConfirm = Boolean(selectedDay && selectedTime);

  const handleConfirm = () => {
    if (!selectedDay || !selectedTime) return;
    const booking = addBooking({
      shopId: shop.id,
      dressIds: bagDresses.map((d) => d.id),
      day: selectedDay,
      time: selectedTime,
    });
    router.push(`/booking/complete?bookingId=${booking.id}`);
  };

  return (
    <div className="flex flex-col lg:mx-auto lg:max-w-2xl">
      <div className="flex flex-col gap-2 p-4 sm:px-6">
        <h1 className="font-serif text-xl text-foreground lg:text-2xl">{shop.name}</h1>
        <p className="text-xs text-foreground/50">{shop.address}</p>
        <p className="text-sm font-semibold text-accent">
          예상 대여가 {shop.priceRange.min.toLocaleString()}~{shop.priceRange.max.toLocaleString()}원
        </p>
        {bagDresses.length > 0 ? (
          <p className="text-sm text-foreground/70">
            담긴 드레스: {bagDresses.map((d) => d.name).join(", ")}
          </p>
        ) : (
          <p className="text-sm text-foreground/50">이 샵에 담긴 드레스가 없어요</p>
        )}
      </div>

      <div className="flex flex-col gap-3 border-t border-black/5 p-4 sm:px-6">
        <h2 className="text-sm font-semibold text-foreground">날짜 선택</h2>
        <div className="flex gap-2 overflow-x-auto">
          {orderedDays.map(({ day, date }) => (
            <Chip
              key={day}
              label={`${day}(${formatSlotDate(date)})`}
              active={selectedDay === day}
              onClick={() => setSelectedDay(day)}
            />
          ))}
        </div>

        <h2 className="text-sm font-semibold text-foreground">시간 선택</h2>
        <div className="flex gap-2 overflow-x-auto">
          {slots.times.map((time) => (
            <Chip
              key={time}
              label={time}
              active={selectedTime === time}
              onClick={() => setSelectedTime(time)}
            />
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-black/5 bg-white/95 p-4 backdrop-blur sm:px-6">
        <button
          type="button"
          onClick={handleConfirm}
          disabled={!canConfirm}
          className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-white disabled:opacity-40"
        >
          예약 확정
        </button>
      </div>
    </div>
  );
}

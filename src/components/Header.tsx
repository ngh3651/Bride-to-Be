"use client";

import Link from "next/link";
import { useTourBag } from "@/context/TourBagContext";

export function Header() {
  const { shopCount } = useTourBag();

  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-[#E7DECF] bg-[#F7F3EC] px-4 py-3 sm:px-6 lg:px-8">
      <button
        type="button"
        aria-label="메뉴"
        className="flex h-8 w-8 flex-col items-start justify-center gap-1"
      >
        <span className="h-px w-5 bg-[#241F1B]" />
        <span className="h-px w-5 bg-[#241F1B]" />
        <span className="h-px w-5 bg-[#241F1B]" />
      </button>

      <Link href="/" className="btb-logo" aria-label="Bride to Be 홈">
        <span className="btb-line">
          <span className="btb-b">B</span>RIDE
        </span>
        <span className="btb-mid">
          <span className="btb-rule" />
          <span className="btb-to">to</span>
          <span className="btb-rule" />
        </span>
        <span className="btb-line">
          <span className="btb-b">B</span>E
        </span>
      </Link>

      <Link
        href="/tourbag"
        aria-label="투어백"
        className="relative flex h-8 w-8 items-center justify-center justify-self-end text-lg"
      >
        👜
        {shopCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold leading-none text-white">
            {shopCount}
          </span>
        )}
      </Link>
    </header>
  );
}

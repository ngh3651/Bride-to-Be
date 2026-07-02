import Link from "next/link";
import type { Dress } from "@/types";
import { DressImage } from "@/components/DressImage";

export function DressCard({ dress }: { dress: Dress }) {
  return (
    <Link
      href={`/dress/${dress.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_16px_28px_-12px_rgba(36,31,27,0.22)]"
    >
      <DressImage
        src={dress.image}
        alt={dress.name}
        className="transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
      />
      <div className="flex flex-col gap-1 p-3">
        <span className="w-fit rounded-full bg-blush px-2 py-0.5 text-[11px] text-accent">
          {dress.style}
        </span>
        <p className="text-sm text-foreground">{dress.name}</p>
        <p className="text-sm font-medium text-foreground">{dress.price.toLocaleString()}원~</p>
      </div>
    </Link>
  );
}

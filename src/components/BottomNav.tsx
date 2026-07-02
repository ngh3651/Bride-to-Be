"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTourBag } from "@/context/TourBagContext";

const TABS = [
  { href: "/", label: "홈" },
  { href: "/shops", label: "샵" },
  { href: "/tourbag", label: "투어백" },
  { href: "/my", label: "마이" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function BottomNav() {
  const pathname = usePathname();
  const { shopCount } = useTourBag();

  return (
    <nav className="flex border-t border-black/10 bg-white">
      {TABS.map((tab) => {
        const active = isActive(pathname, tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`relative flex flex-1 flex-col items-center gap-1 py-3 text-sm ${
              active ? "font-semibold text-black" : "text-zinc-500"
            }`}
          >
            {tab.label}
            {tab.href === "/tourbag" && shopCount > 0 && (
              <span className="absolute right-6 top-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">
                {shopCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

import Link from "next/link";

const SHOP_LINKS = [
  { label: "드레스", href: "/" },
  { label: "샵", href: "/shops" },
];

const HELP_LINKS = ["이용안내", "자주묻는질문"];

export function Footer() {
  return (
    <footer className="bg-[#241F1B] px-4 py-10 text-[#E7DECF] sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto flex max-w-screen-xl flex-col gap-10 lg:flex-row lg:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-lg tracking-[0.2em] text-[#A8894F]">BRIDE TO BE</p>
          <p className="max-w-xs text-xs text-[#E7DECF]/70">
            예비 신부를 위한 드레스 투어 쇼핑몰. 드레스를 둘러보고, 마음에 드는 샵을 담아
            피팅 예약까지 한 번에 끝내보세요.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-white">쇼핑</p>
            {SHOP_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-[#E7DECF]/70">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-white">도움말</p>
            {HELP_LINKS.map((label) => (
              <span key={label} className="text-xs text-[#E7DECF]/70">
                {label}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-white">고객센터</p>
            <span className="text-xs text-[#E7DECF]/70">평일 10:00~18:00</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-screen-xl border-t border-white/10 pt-6 text-[10px] text-[#E7DECF]/50">
        © 2026 Bride to Be. All rights reserved.
      </div>
    </footer>
  );
}

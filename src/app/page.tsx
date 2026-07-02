"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dressesData from "@/data/dresses.json";
import type { Dress, DressStyle } from "@/types";
import { Chip } from "@/components/Chip";
import { DressCard } from "@/components/DressCard";

const STYLES: DressStyle[] = ["벨라인", "머메이드", "A라인", "프린세스"];
const dresses = dressesData as Dress[];
const popularDresses = dresses.slice(0, 4);

const STYLE_DESCRIPTIONS: Record<DressStyle, string> = {
  벨라인: "허리선부터 종 모양으로 자연스럽게 퍼지는 라인",
  머메이드: "허리부터 골반까지 붙고 무릎 아래로 퍼지는 라인",
  "A라인": "허리부터 밑단까지 A자로 완만하게 퍼지는 라인",
  프린세스: "허리선부터 풍성하게 부풀어 오르는 볼륨감 있는 라인",
};

export default function Home() {
  const [selectedStyle, setSelectedStyle] = useState<DressStyle | null>(null);

  const filteredDresses = useMemo(
    () => (selectedStyle ? dresses.filter((dress) => dress.style === selectedStyle) : dresses),
    [selectedStyle]
  );

  const toggleStyle = (style: DressStyle) => {
    setSelectedStyle((prev) => (prev === style ? null : style));
  };

  return (
    <div className="flex flex-col">
      <HeroSection />
      <PopularSection />

      <div id="dress-list" className="flex flex-col">
        <header className="px-4 pb-2 pt-8 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl text-foreground lg:text-3xl">드레스 둘러보기</h2>
          <p className="mt-1 text-sm text-foreground/60">
            마음에 드는 드레스를 담아 투어를 시작해보세요
          </p>
        </header>

        <div className="flex flex-wrap gap-2 overflow-x-auto px-4 pt-4 sm:px-6 lg:px-8">
          <Chip label="전체" active={selectedStyle === null} onClick={() => setSelectedStyle(null)} />
          {STYLES.map((style) => (
            <Chip
              key={style}
              label={style}
              active={selectedStyle === style}
              onClick={() => toggleStyle(style)}
            />
          ))}
        </div>

        <p className="px-4 pb-4 pt-1.5 text-xs text-foreground/50 sm:px-6 lg:px-8">
          {selectedStyle ? STYLE_DESCRIPTIONS[selectedStyle] : " "}
        </p>

        <div className="grid grid-cols-2 gap-3 px-4 pb-8 sm:grid-cols-3 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8 lg:pb-16 xl:grid-cols-5">
          {filteredDresses.map((dress) => (
            <DressCard key={dress.id} dress={dress} />
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const heroDress = dresses[0];

  return (
    <section className="flex flex-col gap-8 px-4 pb-10 pt-8 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:py-16">
      <div className="flex flex-1 flex-col gap-4 lg:gap-6">
        <h1 className="font-serif text-3xl leading-tight text-foreground lg:text-5xl">
          당신의 드레스 투어,
          <br />
          여기서 시작하세요
        </h1>
        <p className="text-sm text-foreground/60 lg:text-base">
          가격까지 미리 확인하고, 마음에 드는 샵만 골라 담으세요
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#dress-list"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            드레스 둘러보기
          </a>
          <Link
            href="/shops"
            className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-foreground"
          >
            샵 보기
          </Link>
        </div>
      </div>

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-blush-soft lg:w-[420px] lg:flex-none">
        {!imageFailed && (
          <Image
            src={heroDress.image}
            alt=""
            fill
            unoptimized={!heroDress.image.startsWith("/")}
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
    </section>
  );
}

function PopularSection() {
  return (
    <section className="flex flex-col gap-3 border-t border-black/5 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl text-foreground lg:text-2xl">지금 인기 있는 드레스</h2>
        <a href="#dress-list" className="text-xs text-accent">
          전체 보기
        </a>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {popularDresses.map((dress) => (
          <div key={dress.id} className="w-40 shrink-0 sm:w-48">
            <DressCard dress={dress} />
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";

function isLocalImage(src: string) {
  return src.startsWith("/");
}

export function DressImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden bg-blush-soft ${className ?? ""}`}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center px-2 text-center text-xs text-foreground/40">
          {alt}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized={!isLocalImage(src)}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

"use client";

import { useEffect } from "react";
import Image from "next/image";

/** Shows photos[index]. When the notepad flips, the photo simply swaps to the next one. */
export default function HeroPhoto({ photos, index, alt, sizes }) {
  const src = photos[index % photos.length];

  // Load every photo early so the swaps are instant.
  useEffect(() => {
    photos.forEach((p) => {
      const im = new window.Image();
      im.src = p;
    });
  }, [photos]);

  return <Image src={src} alt={alt} width={408} height={599} sizes={sizes} priority className="block h-auto w-full" />;
}

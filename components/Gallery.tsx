"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Product } from "@/lib/types";

const ModelViewer = dynamic(() => import("./ModelViewer"), {
  ssr: false,
  loading: () => <div className="h-96 animate-pulse bg-base/40" />
});

interface GalleryProps {
  product: Product;
}

export default function Gallery({ product }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = product.media[activeIndex] ?? product.media[0];

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl border border-base-200 bg-black/80 p-2 dark:border-base-700">
        <div className="relative h-[420px] w-full overflow-hidden rounded-[26px] transition-opacity duration-300" key={active.src}>
          {active.type === "image" ? (
            <Image
              src={active.src}
              alt={active.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          ) : active.type === "video" ? (
            <video
              className="h-full w-full object-cover"
              src={active.src}
              controls
              poster={product.heroMedia}
            />
          ) : (
            <ModelViewer src={active.src} alt={active.alt} />
          )}
        </div>
        <div className="absolute right-6 top-6 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-base-700 shadow">
          4K Zoom + AR Ready
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {product.media.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="relative h-20 w-28 flex-shrink-0 overflow-hidden rounded-2xl border border-base-200 transition hover:border-emerald dark:border-base-700"
          >
            {item.type === "video" ? (
              <video
                className="h-full w-full object-cover"
                src={item.src}
                muted
              />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="112px"
              />
            )}
            {index === activeIndex ? (
              <span className="absolute inset-0 rounded-2xl border-2 border-emerald" />
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}

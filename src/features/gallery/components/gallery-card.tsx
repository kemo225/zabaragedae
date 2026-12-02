"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";

import type { GalleryImage } from "@/src/features/gallery/types/gallery";

interface GalleryCardProps {
  image: GalleryImage;
  onExpand: (image: GalleryImage) => void;
}

export function GalleryCard({ image, onExpand }: GalleryCardProps) {
  return (
    <button
      type="button"
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[16px] bg-[#0B3B3C] shadow-sm ring-1 ring-black/5 transition duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9A052] md:rounded-[20px]"
      onClick={() => onExpand(image)}
    >
      {/* Image */}
      <div className="relative aspect-square w-full">
        <Image
          src={image.imageUrl}
          alt={`Gallery image ${image.id}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 440px) 360px, 82vw"
        />
      </div>

      {/* Expand icon overlay */}
      <div
        aria-hidden="true"
        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A052] text-[#003A5A] shadow-md transition-transform duration-200 group-hover:scale-110"
      >
        <Maximize2 size={18} />
      </div>
    </button>
  );
}

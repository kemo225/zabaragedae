
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import type { TourCategory } from "@/src/features/categories/types/tour-category";

interface CategoryCardProps {
  category: TourCategory;
}

const FALLBACK_IMAGE_URL = "/Hero/RedSea.png";

export function CategoryCard({ category }: CategoryCardProps) {
  const locale = useLocale();
  const t = useTranslations("Categories");
  const [imageFailed, setImageFailed] = useState(false);
  const params = new URLSearchParams({
    category: category.slug,
    typeId: String(category.id),
  });

  return (
    <Link
      href={`/${locale}/trips?${params.toString()}`}
      className="group relative block aspect-[3/4] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A659]"
    >
      <Image
        src={imageFailed ? FALLBACK_IMAGE_URL : category.imageUrl}
        alt={category.title}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
        onError={() => setImageFailed(true)}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,59,60,0.95)_0%,rgba(11,59,60,0.4)_55%,rgba(0,0,0,0.1)_100%)]" />
   
      <div className="absolute inset-x-0 bottom-0 p-3.5 min-[380px]:p-4 sm:p-5">
        <h3 className="font-serif text-lg min-[360px]:text-xl font-bold leading-tight text-white md:text-[22px]">
          {category.title}
        </h3>
    
        <span className="mt-3 inline-flex text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A659]">
          {t("discover")}
        </span>
      </div>
    </Link>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";
import { GalleryLightbox } from "@/src/features/gallery/components/gallery-lightbox";
import type { GalleryImage } from "@/src/features/gallery/types/gallery";
import { useHorizontalDragScroll } from "@/src/shared/hooks/use-horizontal-drag-scroll";

type GalleryMarqueeRowProps = {
  items: GalleryImage[];
  direction: "left" | "right";
  rowNumber: number;
  galleryTitle: string;
  imagePositions: Map<number, number>;
  onOpen: (image: GalleryImage) => void;
};

function GalleryMarqueeRow({
  items,
  direction,
  rowNumber,
  galleryTitle,
  imagePositions,
  onOpen,
}: GalleryMarqueeRowProps) {
  const dragScroll = useHorizontalDragScroll();
  const renderImages = (isDuplicate: boolean) =>
    items.map((image, index) => {
      const position = imagePositions.get(image.id) ?? index + 1;

      return (
        <button
          key={`${isDuplicate ? "duplicate" : "image"}-${image.id}-${index}`}
          type="button"
          tabIndex={isDuplicate ? -1 : undefined}
          aria-label={`${galleryTitle} ${position}`}
          onClick={() => onOpen(image)}
          className="group relative aspect-[16/10] w-[70vw] shrink-0 overflow-hidden rounded-lg bg-gray-100 text-left sm:w-[42vw] md:w-[32vw] lg:w-[25vw] xl:w-[21vw] 2xl:w-[18vw]"
        >
          <Image
            src={image.imageUrl}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1536px) 18vw, (min-width: 1280px) 21vw, (min-width: 1024px) 25vw, (min-width: 768px) 32vw, (min-width: 640px) 42vw, 70vw"
          />
        </button>
      );
    });

  return (
    <div
      ref={dragScroll.ref}
      className={`home-gallery-marquee gallery-drag-scroll overflow-x-auto overflow-y-hidden ${
        dragScroll.isDragging ? "is-dragging" : ""
      } ${
        dragScroll.isMomentumScrolling ? "is-momentum-scrolling" : ""
      }`}
      role="group"
      aria-label={`${galleryTitle} ${rowNumber}`}
      onClickCapture={dragScroll.onClickCapture}
      onDragStart={dragScroll.onDragStart}
      onPointerCancel={dragScroll.onPointerCancel}
      onPointerDown={dragScroll.onPointerDown}
      onPointerMove={dragScroll.onPointerMove}
      onPointerUp={dragScroll.onPointerUp}
      tabIndex={0}
    >
      <div
        className={`home-gallery-track home-gallery-track--${direction} flex w-max`}
        style={{ animationDuration: `${Math.max(24, items.length * 5)}s` }}
      >
        <div className="flex w-max shrink-0 gap-3 px-1 sm:gap-4">
          {renderImages(false)}
        </div>
        <div
          className="flex w-max shrink-0 gap-3 px-1 sm:gap-4"
          aria-hidden="true"
        >
          {renderImages(true)}
        </div>
      </div>
    </div>
  );
}

export function HomeGallerySection() {
  const { data: images, isLoading, error } = useGalleryImagesQuery();
  const t = useTranslations("Gallery");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center py-20 text-gray-500">
        {t("loading")}
      </div>
    );
  }

  if (error || !images || images.length === 0) {
    return null;
  }

  const imagePositions = new Map(images.map((image, index) => [image.id, index + 1]));
  const rows = Array.from({ length: 3 }, (_, rowIndex) => {
    const rowImages = images.filter((_, imageIndex) => imageIndex % 3 === rowIndex);
    return rowImages.length > 0 ? rowImages : [images[rowIndex % images.length]];
  });

  const openLightbox = (image: GalleryImage) => {
    const index = images.findIndex((candidate) => candidate.id === image.id);
    if (index !== -1) setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = () => {
    if (lightboxIndex !== null && lightboxIndex < images.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  };

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
      aria-labelledby="home-gallery-title"
      className="w-full overflow-hidden bg-white py-12 md:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 md:gap-5">
        <div className="flex flex-col items-center justify-center px-4 pb-2 text-center">

          <h2
            id="home-gallery-title"
            className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] md:text-4xl"
          >
            {t("title")}
          </h2>
          <div className="mx-auto mt-3 h-1 w-[120px] bg-[#69DD84]" />
        </div>

        {rows.map((row, index) => (
          <GalleryMarqueeRow
            key={`gallery-row-${index + 1}`}
            items={row}
            direction={index % 2 === 0 ? "left" : "right"}
            rowNumber={index + 1}
            galleryTitle={t("title")}
            imagePositions={imagePositions}
            onOpen={openLightbox}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          image={images[lightboxIndex]}
          images={images}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </motion.section>
  );
}

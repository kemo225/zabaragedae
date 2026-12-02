"use client";

import { MapPin, Star, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";

import type { Trip } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import {
  fadeUpVariants,
  staggeredRevealVariants,
} from "@/src/shared/animations/motion-variants";
import { AvailabilityModal } from "./single/availability-modal";
import type { AppLocale } from "@/src/i18n/locales";

interface TourCardProps {
  trip: Trip;
}

export function TourCard({ trip }: TourCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const locale = useLocale() as AppLocale;
  const t = useTranslations("Tours");

  const primaryImage =
    trip.images.find((img) => img.isPrimary) || trip.images[0];

  const tripUrl = `/${locale}/trips/${generateTripSlug(trip.id, trip.name)}`;

  return (
    <>
      <motion.article
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.995 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group flex h-full min-h-0 sm:min-h-[500px] md:min-h-[540px] w-full flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#E1EEF2] bg-white shadow-lg shadow-[#004560]/[0.06] transition-shadow duration-300 hover:shadow-xl hover:shadow-[#004560]/[0.12]"
      >
        {/* Image */}
        <Link
          href={tripUrl}
          className="flex flex-1 flex-col focus-visible:relative focus-visible:z-10 focus-visible:outline-offset-[-4px]"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative aspect-[16/10] w-full shrink-0 overflow-hidden"
          >
            {primaryImage ? (
              <Image
                src={primaryImage.imageUrl}
                alt={trip.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gray-200" />
            )}
          </motion.div>

          {/* Trip information */}
          <motion.div
            variants={staggeredRevealVariants}
            className="flex flex-1 flex-col p-4 min-[380px]:p-5 pb-4"
          >
            <motion.p
              variants={fadeUpVariants}
              className="mb-2 h-[20px] overflow-hidden text-xs font-semibold uppercase tracking-wide text-[#006993]"
            >
              {trip.tripTypeName}
            </motion.p>

            <motion.h3
              variants={fadeUpVariants}
              className="mb-3 line-clamp-2 min-h-12 text-base min-[360px]:text-lg font-semibold text-[var(--color-deep-ocean)]"
            >
              {trip.name}
            </motion.h3>

            <motion.div
              variants={fadeUpVariants}
              className="mb-3 flex h-[24px] items-center gap-1.5 text-sm text-[var(--color-muted)]"
            >
              <MapPin size={16} className="shrink-0" />
              <span className="truncate">{trip.destinationInfo.name}</span>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="flex h-[24px] items-center justify-between text-sm"
            >
              <div className="flex items-center gap-1.5">
              </div>
              <div className="flex items-center gap-1">
                {trip.adultPrice > 0 && <span className="text-[var(--color-muted)]">€</span>}
                <span className="font-semibold text-[#006993]">
                  {trip.adultPrice === 0 ? "Contact us for price" : formatPrice(trip.adultPrice, trip.currencyName)}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </Link>

        {/* Actions stay outside the details link so each control has its own focus target. */}
        <motion.div
          variants={staggeredRevealVariants}
          className="mt-auto flex flex-col gap-2 px-4 min-[380px]:px-5 pb-4"
        >
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Link
              href={tripUrl}
              className="inline-flex h-[44px] w-full items-center justify-center rounded-full bg-[var(--color-deep-ocean)] font-semibold text-white transition-colors hover:bg-[var(--color-ocean)] focus-visible:relative focus-visible:z-10 focus-visible:outline-offset-[-4px]"
            >
              {t("bookNow")}
            </Link>
          </motion.div>
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--color-deep-ocean)] font-semibold text-[var(--color-deep-ocean)] transition-colors hover:bg-slate-50 focus-visible:relative focus-visible:z-10 focus-visible:outline-offset-[-4px]"
            >
              <ShoppingCart size={16} />
              {t("addToCart")}
            </button>
          </motion.div>
        </motion.div>
      </motion.article>

      <AvailabilityModal
        trip={trip}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

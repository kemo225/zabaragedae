"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { Trip } from "@/src/features/tours/types/trip";
import type { AppLocale } from "@/src/i18n/locales";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import { AvailabilityModal } from "./single/availability-modal";

export function HomeTourCard({ trip }: { trip: Trip }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const locale = useLocale() as AppLocale;
  const t = useTranslations("Tours");

  const primaryImage =
    trip.images.find((image) => image.isPrimary) || trip.images[0];
  const tripUrl = `/${locale}/trips/${generateTripSlug(trip.id, trip.name)}`;

  return (
    <>
      <article className="group flex h-full min-h-0 sm:min-h-[500px] md:min-h-[520px] flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#E8E1D3] bg-white shadow-[0_12px_30px_rgba(0,63,70,0.08)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#C9A052]/60 hover:shadow-[0_22px_48px_rgba(0,63,70,0.14)]">
        <Link
          href={tripUrl}
          className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden focus-visible:z-10 focus-visible:outline-offset-[-4px]"
        >
          {primaryImage ? (
            <Image
              src={primaryImage.imageUrl}
              alt={trip.name}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="h-full w-full bg-[#E5D8C4]" />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#003F46]/35 via-transparent to-black/10"
          />
          <span className="absolute left-4 top-4 max-w-[75%] truncate rounded-full border border-white/70 bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#003F46] shadow-sm backdrop-blur-sm">
            {trip.tripTypeName}
          </span>
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#003F46]/90 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm">
            <Clock3 size={13} aria-hidden="true" />
            {trip.durationValue} {trip.durationTypeName}
          </span>
        </Link>

        <div className="flex flex-1 flex-col p-4 min-[380px]:p-5 sm:p-6">
          <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#817967]">
            <MapPin size={13} aria-hidden="true" className="text-[#C9A052]" />
            <span className="truncate">{trip.destinationInfo.name}</span>
          </p>
          <h3 className="line-clamp-2 min-h-14 font-serif text-xl font-semibold leading-7 text-[#003F46] sm:text-[22px]">
            <Link
              href={tripUrl}
              className="transition-colors duration-200 hover:text-[#C9A052]"
            >
              {trip.name}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-[#66645F]">
            {trip.description}
          </p>

          <div className="mt-auto border-t border-[#EEE8DC] pt-4">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#817967]">
                  {t("from")}
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                  <span className="font-serif text-2xl font-semibold leading-none text-[#003F46]">
                    {trip.adultPrice > 0
                      ? formatPrice(trip.adultPrice, trip.currencyName)
                      : t("contactForPrice")}
                  </span>
                  {trip.adultPrice > 0 && (
                    <span className="text-xs text-[#66645F]">
                      {t("perPerson")}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:gap-3">
              <Link
                href={tripUrl}
                className="inline-flex min-h-11 items-center justify-center gap-1 sm:gap-1.5 rounded-xl border border-[#D9E1DE] bg-white px-2 sm:px-3 text-center text-[10px] font-semibold uppercase tracking-[0.06em] min-[380px]:tracking-[0.12em] text-[#003F46] transition-colors duration-200 hover:border-[#003F46] hover:bg-[#F5F8F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A052]"
              >
                <span>{t("viewDetails")}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
              </Link>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#C9A052] bg-[#C9A052] px-2 sm:px-3 text-center text-[10px] font-semibold uppercase tracking-[0.06em] min-[380px]:tracking-[0.12em] text-[#003F46] shadow-sm transition-[background-color,box-shadow] duration-200 hover:bg-[#D5B36F] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003F46]"
              >
                {t("bookNow")}
              </button>
            </div>
          </div>
        </div>
      </article>

      <AvailabilityModal
        trip={trip}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

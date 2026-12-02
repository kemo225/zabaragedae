"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { HomeTourCard } from "@/src/features/tours/components/home-tour-card";
import { TripTypeFilter } from "@/src/features/tours/components/trip-type-filter";

// Animation Variants
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const cardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3, // Wait for header to finish
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ToursSection() {
  const [selectedTypeId, setSelectedTypeId] = useState<number | null>(null);
  const locale = useLocale();
  const t = useTranslations("Tours");

  const { data: tripTypes, isLoading: isLoadingTypes } = useTripTypesQuery();
  
  const orderedTripTypes = useMemo(() => {
    if (!tripTypes) return null;
    const snorkelling = tripTypes.find(t => t.id === 4);
    const others = tripTypes.filter(t => t.id !== 4);
    return snorkelling ? [snorkelling, ...others] : tripTypes;
  }, [tripTypes]);

  const { data: trips, isLoading: isLoadingTrips } = useTripsQuery({
    typeId: selectedTypeId || undefined,
    pageSize: 3,
  });

  const isLoading = isLoadingTypes || isLoadingTrips;

  return (
    <section className="bg-[#F5F1E9] py-12 min-[380px]:py-16 md:py-20 lg:py-24">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto w-full max-w-[1400px] px-4 min-[380px]:px-5 md:px-8 lg:px-10"
      >
        <div className="mb-8 flex flex-col items-center text-center md:mb-10">
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A052] md:text-sm"
          >
            {t("homeEyebrow")}
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="mt-3 max-w-3xl font-serif text-2xl min-[360px]:text-3xl font-semibold leading-tight text-[#003F46] sm:text-4xl md:text-5xl"
          >
            {t("homeTitle")}
          </motion.h2>
          <div className="mt-5 h-px w-16 bg-[#69DD84]" aria-hidden="true" />
        </div>

        <motion.div
          variants={itemVariants}
          className="mb-8 flex justify-center md:mb-10"
        >
          {isLoadingTypes ? (
            <div className="text-sm text-[#66645F]">{t("loadingFilters")}</div>
          ) : orderedTripTypes && orderedTripTypes.length > 0 ? (
            <TripTypeFilter
              tripTypes={orderedTripTypes}
              selectedTypeId={selectedTypeId}
              onSelectType={setSelectedTypeId}
            />
          ) : null}
        </motion.div>

        {isLoading && (
          <div className="py-20 text-center text-[#66645F]" aria-live="polite">
            <p>{t("loadingTours")}</p>
          </div>
        )}

        {!isLoading && trips && trips.length > 0 && (
          <div className="flex flex-col gap-9 md:gap-10">
            <motion.div
              key={selectedTypeId || "all"}
              variants={cardContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            >
              {trips.slice(0, 3).map((trip) => (
                <motion.div
                  key={trip.id}
                  variants={cardVariants}
                  className="h-full min-w-0"
                >
                  <HomeTourCard trip={trip} />
                </motion.div>
              ))}
            </motion.div>

            <div className="flex w-full justify-center px-4">
              <Link
                href={`/${locale}/trips`}
                className="inline-flex min-h-11 items-center justify-center border border-[#003F46] px-8 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#003F46] transition-colors duration-200 hover:bg-[#003F46] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A052]"
              >
                {t("viewMore")}
              </Link>
            </div>
          </div>
        )}

        {!isLoading && (!trips || trips.length === 0) && (
          <div className="py-20 text-center text-[#66645F]">
            <p>{t("noTours")}</p>
          </div>
        )}
      </motion.div>
    </section>
  );
}

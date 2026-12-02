"use client";

import type { Trip } from "@/src/features/tours/types/trip";
import { TourCard } from "@/src/features/tours/components/tour-card";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  fadeUpVariants,
  staggeredRevealVariants,
} from "@/src/shared/animations/motion-variants";

interface TripsGridProps {
  trips: Trip[];
  isLoading: boolean;
  error: Error | null;
}

export function TripsGrid({ trips, isLoading, error }: TripsGridProps) {
  const t = useTranslations("TripsPage.grid");
  
  if (error) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="show"
        className="flex w-full items-center justify-center rounded-2xl bg-red-50 py-12 text-center text-red-500"
      >
        <p>{t("error")}</p>
      </motion.div>
    );
  }

  if (isLoading) {
    return (
      <motion.div
        variants={staggeredRevealVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            variants={fadeUpVariants}
            className="h-[460px] w-full animate-pulse rounded-[24px] bg-gray-100 md:h-[480px]"
          />
        ))}
      </motion.div>
    );
  }

  if (trips.length === 0) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="show"
        className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 py-16 text-center"
      >
        <p className="text-lg font-medium text-gray-500">{t("noTripsTitle")}</p>
        <p className="mt-1 text-sm text-gray-400">
          {t("noTripsDescription")}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={staggeredRevealVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {trips.map((trip) => (
          <motion.div
            key={trip.id}
            id={`trip-card-${trip.id}`}
            layout
            variants={fadeUpVariants}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
            style={{
              scrollMarginTop: "calc(var(--site-header-height, 88px) + 1rem)",
            }}
          >
            <TourCard trip={trip} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

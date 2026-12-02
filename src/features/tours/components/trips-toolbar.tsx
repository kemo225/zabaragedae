"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { fadeUpVariants } from "@/src/shared/animations/motion-variants";

interface TripsToolbarProps {
  totalCount: number;
}

export function TripsToolbar({ totalCount }: TripsToolbarProps) {
  const t = useTranslations("TripsPage.toolbar");
  const countLabel = t(totalCount === 1 ? "tripFound" : "tripsFound", {
    count: totalCount,
  });

  return (
    <div className="mb-5 flex min-h-12 items-center justify-between rounded-2xl border border-[#DFE9EA] bg-white px-3 py-2.5 shadow-[0_10px_30px_-24px_rgba(13,59,56,0.45)] sm:px-5">
      <AnimatePresence mode="wait">
        <motion.p
          key={totalCount}
          variants={fadeUpVariants}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
          className="text-[13px] font-semibold text-[#4B5563] sm:text-sm"
          aria-live="polite"
        >
          {countLabel}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

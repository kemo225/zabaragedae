"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import type { AppLocale } from "@/src/i18n/locales";
import { fadeUpVariants } from "@/src/shared/animations/motion-variants";

export function TripsBreadcrumb() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("TripsPage.breadcrumb");
  const a11yT = useTranslations("A11y");
  
  return (
    <motion.nav
      variants={fadeUpVariants}
      initial="hidden"
      animate="show"
      className="bg-white py-4"
      aria-label={a11yT("breadcrumb")}
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-center gap-x-2 text-center text-[12px] leading-[160%] text-[#8d929b] sm:text-[13px] lg:text-sm">
          <Link
            href={`/${locale}`}
            className="transition-colors hover:text-[var(--color-ocean)]"
          >
            {t("home")}
          </Link>
          <span aria-hidden="true">&gt;</span>
          <span className="font-medium text-[var(--color-ocean)]">
            {t("explore")}
          </span>
        </div>
      </div>
    </motion.nav>
  );
}

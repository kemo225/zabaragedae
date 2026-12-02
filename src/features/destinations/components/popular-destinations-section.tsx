"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import styles from "./popular-destinations-section.module.css";
import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";

export interface DestinationItem {
  id: number | string;
  name: string;
  imageUrl: string;
  href?: string;
}

export interface PopularDestinationsSectionProps {
  destinations?: DestinationItem[];
  title?: string;
  subtitle?: string;
  viewMoreLabel?: string;
  viewMoreHref?: string;
  exploreTripsLabel?: string;
  className?: string;
}



// Motion animation variants for smooth editorial entrance
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function DestinationCard({
  destination,
  exploreTripsLabel,
  locale,
}: {
  destination: DestinationItem;
  exploreTripsLabel: string;
  locale: string;
}) {
  const [imgSrc, setImgSrc] = useState(destination.imageUrl);

  // Compute destination link: honor explicit href (adjusting locale if standard /en/ is used in non-en locale) or fall back to /${locale}/trips?destinationId=${id}
  let targetHref = destination.href;
  if (targetHref) {
    if (locale && locale !== "en" && targetHref.startsWith("/en/")) {
      targetHref = targetHref.replace(/^\/en\//, `/${locale}/`);
    }
  } else {
    targetHref = `/${locale || "en"}/trips?destinationId=${destination.id}`;
  }

  return (
    <motion.div
      variants={cardItemVariants}
      className={`w-full ${styles.card}`}
    >
      <Link
        href={targetHref}
        className="group relative block h-full w-full overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sahara-gold"
      >
        {/* Full-bleed background image with smooth scale on card hover */}
        <Image
          src={imgSrc}
          alt={destination.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 67vw, 50vw"
          onError={() => {
            // Fallback gracefully to high quality local asset if remote or specified URL fails
            if (imgSrc !== "/Hero/sunset.webp") {
              setImgSrc("/Hero/sunset.webp");
            }
          }}
        />

        {/* Bottom-up dark vignette/gradient scrim for crisp typography */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-emerald-teal/90 via-deep-emerald-teal/20 to-transparent transition-opacity duration-300 group-hover:from-deep-emerald-teal/95"
          aria-hidden="true"
        />

        {/* Center Hover CTA Pill (Translucent Frosted-Glass) */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="pointer-events-auto translate-y-2 rounded-sm border border-crisp-white/40 bg-crisp-white/15 px-5 py-2.5 text-xs font-medium text-crisp-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 hover:bg-crisp-white/25 md:text-sm">
            {exploreTripsLabel}
          </span>
        </div>

        {/* Destination Name rendered in bold serif near bottom center */}
        <div className="absolute inset-x-0 bottom-2.5 px-1.5 min-[360px]:bottom-3 min-[360px]:px-2 sm:bottom-5 sm:px-4 text-center">
          <h3 className="font-serif text-sm min-[360px]:text-base min-[400px]:text-lg sm:text-xl font-bold text-crisp-white drop-shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 md:text-2xl break-words">
            {destination.name}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}

export function PopularDestinationsSection({
  destinations,
  title,
  viewMoreLabel,
  viewMoreHref,
  exploreTripsLabel,
  className = "",
}: PopularDestinationsSectionProps) {
  const locale = useLocale();
  const t = useTranslations("PopularDestinations");
  const destinationsQuery = useDestinationsQuery(false);
  const apiDestinations = destinationsQuery.data?.slice(0, 6).map((destination) => ({
    id: destination.id,
    name: destination.name,
    imageUrl: destination.imageUrl,
  })) ?? [];

  const finalTitle = title ?? t("title");
  const finalViewMoreLabel = viewMoreLabel ?? t("viewMore");
  const finalExploreTripsLabel = exploreTripsLabel ?? t("exploreTrips");

  // The route segment is capitalized in this app's App Router tree.
  const defaultViewMoreHref = `/${locale}/Destinations`;
  const finalViewMoreHref = viewMoreHref ?? defaultViewMoreHref;

  let displayDestinations: DestinationItem[] = apiDestinations;
  if (displayDestinations.length === 0 && destinations?.length) {
    displayDestinations = destinations.slice(0, 6);
  }

  return (
    <section
      className={`w-full bg-soft-alabaster py-16 md:py-24 ${className}`}
      aria-labelledby="popular-destinations-heading"
    >
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* 1. 3-Part Top Header Layout */}
        <div className="grid grid-cols-1 items-end md:grid-cols-3">
          {/* Left Column Spacer (Balances the 3-column grid on desktop) */}
          <div className="hidden md:block" aria-hidden="true" />

          {/* Center Column: Typography & Title Stack */}
          <motion.div
            variants={headerVariants}
            className="flex flex-col items-center text-center"
          >
            {/* Eyebrow / Script Subtitle */}


            {/* Main Heading */}
            <h2
              id="popular-destinations-heading"
              className="mt-1 font-serif text-2xl min-[360px]:text-3xl font-bold tracking-tight text-deep-emerald-teal md:text-4xl lg:text-[2.65rem]"
            >
              {finalTitle}
            </h2>

            {/* Underline Accent */}
            <div
              className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#69DD84]"
              role="presentation"
              aria-hidden="true"
            />
          </motion.div>

          {/* Right Column: Top-Right "View More" Action Button */}
          <motion.div
            variants={headerVariants}
            className="mt-6 flex justify-center md:mt-0 md:justify-end"
          >
            <Link
              href={finalViewMoreHref}
              className="inline-flex items-center justify-center rounded-sm border border-deep-emerald-teal px-7 py-2.5 text-sm font-medium text-deep-emerald-teal transition-all duration-300 hover:bg-deep-emerald-teal hover:text-crisp-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sahara-gold"
            >
              {finalViewMoreLabel}
            </Link>
          </motion.div>
        </div>

        {/* 2. Destination Cards Grid */}
        <motion.div
          variants={gridContainerVariants}
          className={`mt-12 ${styles.grid}`}
        >
          {displayDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              exploreTripsLabel={finalExploreTripsLabel}
              locale={locale}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PopularDestinationsSection;

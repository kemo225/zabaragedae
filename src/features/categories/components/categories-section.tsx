"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";

import { useTourCategoriesQuery } from "@/src/features/categories/api/get-tour-categories";
import { CategoryCard } from "@/src/features/categories/components/category-card";
import {
  fadeUpVariants,
  staggeredRevealVariants,
} from "@/src/shared/animations/motion-variants";

const sectionVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const headerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

export function CategoriesSection() {
  const { data: categories, isLoading, error, refetch } =
    useTourCategoriesQuery();
  const t = useTranslations("Categories");

  return (
    <section className="bg-[#F8F9F8] py-12 min-[380px]:py-16 md:py-20 lg:py-24">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto w-full max-w-[1400px] px-4 min-[380px]:px-5 md:px-8 lg:px-10"
      >
        <motion.header
          variants={headerVariants}
          className="mx-auto mb-12 max-w-[680px] text-center"
        >
          <motion.p
            variants={fadeUpVariants}
            className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A659] sm:text-xs"
          >
            {t("eyebrow")}
          </motion.p>
          <motion.h2
            variants={fadeUpVariants}
            className="mt-3 font-serif text-2xl min-[360px]:text-3xl font-bold leading-tight text-[#0B3B3C] sm:text-[40px] md:text-5xl"
          >
            {t("sectionTitle")}
          </motion.h2>
        </motion.header>

        {isLoading ? (
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            role="status"
            aria-label={t("loading")}
          >
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="relative aspect-[3/4] animate-pulse overflow-hidden bg-[#E4E9E6]"
                aria-hidden="true"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B3C]/50 via-transparent to-transparent" />
                <div className="absolute left-3 top-3 h-5 w-24 bg-[#0B3B3C]/20" />
                <div className="absolute inset-x-4 bottom-4 space-y-3">
                  <div className="h-6 w-3/4 bg-white/40" />
                  <div className="h-4 w-full bg-white/30" />
                  <div className="h-4 w-2/3 bg-white/30" />
                  <div className="h-3 w-20 bg-[#C9A659]/50" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            className="border border-[#C9A659]/50 px-6 py-12 text-center"
            role="alert"
          >
            <p className="text-[#0B3B3C]">{t("error")}</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-5 border border-[#0B3B3C] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#0B3B3C] transition-colors hover:bg-[#0B3B3C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A659] focus-visible:ring-offset-2"
            >
              {t("retry")}
            </button>
          </div>
        ) : categories?.length ? (
          <motion.div
            variants={staggeredRevealVariants}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            aria-label={t("title")}
          >
            {categories.slice(0, 4).map((category) => (
              <motion.div
                key={category.id}
                variants={fadeUpVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <p className="py-12 text-center text-[#5A6B6C]" role="status">
            {t("empty")}
          </p>
        )}
      </motion.div>
    </section>
  );
}

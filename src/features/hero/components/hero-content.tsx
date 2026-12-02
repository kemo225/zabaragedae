"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { fadeUpVariants } from "@/src/shared/animations/motion-variants";

const heroVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.16, delayChildren: 0.12 },
  },
};

const ctaVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export function HeroContent() {
  const locale = useLocale();
  const t = useTranslations("SiteExtras.Hero.home");
  const tripsHref = `/${locale}/trips`;
  const contactHref = `/${locale}/contact-us`;

  return (
    <motion.div
      variants={heroVariants}
      initial="hidden"
      animate="show"
      className="max-w-[920px]"
    >
      <motion.h1
        variants={fadeUpVariants}
        className="max-w-[880px] font-serif text-[28px] min-[360px]:text-[34px] min-[420px]:text-[38px] font-medium leading-[1.1] text-white sm:text-6xl lg:text-7xl xl:text-[82px]"
      >
        {t("titlePrefix")} <em className="break-words sm:whitespace-nowrap text-[#E5C78E]">{t("titleAccent")}</em>
      </motion.h1>

      <motion.p
        variants={fadeUpVariants}
        className="mt-5 max-w-[650px] text-sm leading-6 text-white/90 sm:mt-7 sm:text-lg sm:leading-8"
      >
        {t("description")}
      </motion.p>

      <motion.div
        variants={ctaVariants}
        className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center"
      >
        <motion.div variants={fadeUpVariants} className="w-full sm:w-auto">
          <Link
            href={tripsHref}
            className="inline-flex min-h-12 sm:min-h-14 w-full sm:w-auto items-center justify-center gap-3 bg-[#CFA45A] px-6 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0D3B38] transition-colors hover:bg-[#B88E46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-8"
          >
            {t("exploreCta")} <ArrowRight size={16} />
          </Link>
        </motion.div>
        <motion.div variants={fadeUpVariants} className="w-full sm:w-auto">
          <Link
            href={contactHref}
            className="inline-flex min-h-12 sm:min-h-14 w-full sm:w-auto items-center justify-center border border-[#CFA45A]/40 bg-[#0D3B38]/75 px-6 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-[#13504B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E] sm:px-8"
          >
            {t("bookCta")}
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

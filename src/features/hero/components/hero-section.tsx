"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HeroContent } from "@/src/features/hero/components/hero-content";
import { useTranslations } from "next-intl";
import { getHeroImageUrl } from "@/src/features/hero/api";
import { useHeroImageQuery } from "@/src/features/hero/hooks";

export function HeroSection() {
  const t = useTranslations("A11y");
  const heroImageQuery = useHeroImageQuery();
  const heroImageUrl =
    heroImageQuery.data?.success && heroImageQuery.data.data.imageUrl
      ? getHeroImageUrl(heroImageQuery.data.data.imageUrl)
      : "/Hero/Gemini_Generated_Image_5e5rq45e5rq45e5r.jpg";
  return (
    <section
      aria-label={t("heroLabel")}
      className="home-hero relative isolate flex w-full items-center overflow-hidden bg-[#0D3B38]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.025 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={heroImageUrl}
          alt={t("heroImageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D3B38]/80 via-[#0D3B38]/40 to-[#0D3B38]/5" />
      <div className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-[#0D3B38]/85 to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-10 min-[380px]:px-5 min-[380px]:py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <HeroContent />
      </div>
    </section>
  );
}

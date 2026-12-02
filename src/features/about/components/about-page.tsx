"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye, MessageCircle, Target } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";

import type { AppLocale } from "@/src/i18n/locales";

// Hero animations
const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Section animations
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

// Card animations
const cardSlideLeft: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const cardSlideRight: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Offer cards
const offerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const offerCardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const offerItems = [
  {
    key: "seaTrips",
    image: "/AboutUs/vist.png",
  },
  {
    key: "desertSafari",
    image: "/AboutUs/camel.png",
  },
  {
    key: "historicalTours",
    image: "/AboutUs/temp.png",
  },
] as const;

export function AboutPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("AboutPage");
  const a11yT = useTranslations("A11y");
  const tHero = useTranslations("Hero");

  return (
    <div className="page-typography">
      <section
        aria-labelledby="about-hero-title"
        className="relative isolate flex min-h-[620px] overflow-hidden bg-[#0B3434] px-5 pb-16 pt-7 text-white sm:px-8 lg:min-h-[680px] lg:px-10 lg:pb-20"
      >
        <Image
          src="/AboutUs/Gemini_Generated_Image_7di03d7di03d7di0.jpg"
          alt={a11yT("heroImageAlt")}
          fill
          sizes="100vw"
          loading="eager"
          className="absolute inset-0 -z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,37,39,0.94)_0%,rgba(5,37,39,0.78)_48%,rgba(5,37,39,0.25)_100%)]"
        />
        <div className="mx-auto flex w-full max-w-[1280px] flex-col">
          <nav
            aria-label={a11yT("breadcrumb")}
            className="flex items-center gap-2 text-sm text-white/70"
          >
            <Link
              href={`/${locale}`}
              className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
            >
              {t("breadcrumb.home")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#E5C78E]">
              {t("breadcrumb.about")}
            </span>
          </nav>

          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="show"
            className="my-auto max-w-[760px] py-16"
          >
            <motion.p
              variants={heroItemVariants}
              className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E5C78E] sm:text-sm"
            >
              <span className="h-px w-9 bg-[#E5C78E]" aria-hidden="true" />
              {t("hero.subtitle")}
            </motion.p>
            <motion.h1
              id="about-hero-title"
              variants={heroItemVariants}
              className="max-w-[720px] font-serif text-3xl min-[360px]:text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-7xl"
            >
              {t("hero.title")}
            </motion.h1>
            <motion.p
              variants={heroItemVariants}
              className="mt-6 max-w-[640px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8"
            >
              {t("intro.description")}
            </motion.p>
            <motion.div
              variants={heroItemVariants}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href={`/${locale}/trips`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D6B36F] px-7 text-sm font-bold text-[#103B3A] shadow-lg transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#E5C78E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#103B3A]"
              >
                {tHero("cta")}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/201093943595"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={a11yT("whatsapp")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
              >
                <MessageCircle size={17} aria-hidden="true" />
                {a11yT("whatsapp")}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
            <motion.div
              variants={imageVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="relative mx-auto w-full max-w-[500px]"
            >
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-[32px] bg-[#D8B978]/25 sm:-bottom-5 sm:-left-5"
              />
              <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-white p-3 shadow-[0_24px_70px_rgba(16,59,58,0.12)] sm:p-6">
                <Image
                  src="/AboutUs/ImageAboutus.png"
                  alt={t("company.imageAlt")}
                  width={520}
                  height={520}
                  sizes="(max-width: 1023px) 90vw, 500px"
                  className="h-auto w-full object-contain"
                />
              </div>
            </motion.div>

            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="min-w-0"
            >
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A77D36]">
                {t("company.title")}
              </p>
              <h2 className="max-w-[620px] font-serif text-3xl font-semibold leading-tight text-[#103B3A] sm:text-4xl lg:text-5xl">
                {t("intro.title")}
              </h2>
              <p className="mt-6 text-base leading-7 text-[#596563] sm:text-lg sm:leading-8">
                {t("company.description.part1")}
              </p>
              <p className="mt-4 text-base leading-7 text-[#596563] sm:text-lg sm:leading-8">
                {t("company.description.part2")}
              </p>
            </motion.div>
          </div>

          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
            <motion.article
              variants={cardSlideLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="h-full rounded-[26px] border border-[#E8E2D6] bg-white p-6 shadow-[0_12px_35px_rgba(16,59,58,0.06)] sm:p-8"
            >
              <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-[#F6F0E2] text-[#A77D36]">
                <Target size={23} aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#103B3A] sm:text-3xl">
                {t("mission.title")}
              </h3>
              <div className="my-4 h-px w-12 bg-[#D6B36F]" aria-hidden="true" />
              <p className="text-sm leading-7 text-[#596563] sm:text-base">
                {t("mission.description")}
              </p>
            </motion.article>
            <motion.article
              variants={cardSlideRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="h-full rounded-[26px] border border-[#E8E2D6] bg-white p-6 shadow-[0_12px_35px_rgba(16,59,58,0.06)] sm:p-8"
            >
              <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-[#E8F0EC] text-[#145E52]">
                <Eye size={23} aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#103B3A] sm:text-3xl">
                {t("vision.title")}
              </h3>
              <div className="my-4 h-px w-12 bg-[#D6B36F]" aria-hidden="true" />
              <p className="text-sm leading-7 text-[#596563] sm:text-base">
                {t("vision.description")}
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#103B3A] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <Image
          src="/AboutUs/worldAboutus.png"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className="pointer-events-none -z-10 object-cover object-center opacity-[0.08]"
        />
        <div className="mx-auto w-full max-w-[1200px]">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="mx-auto max-w-[700px] text-center"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#E5C78E]">
              {t("hero.subtitle")}
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              {t("offers.title")}
            </h2>
            <div
              className="mx-auto mt-6 h-px w-16 bg-[#D6B36F]"
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            variants={offerContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3"
          >
            {offerItems.map((item, index) => (
              <motion.article
                key={item.key}
                variants={offerCardVariants}
                className={`group flex h-full flex-col items-center rounded-[26px] border border-white/10 bg-white/[0.96] px-6 py-8 text-center text-[#103B3A] shadow-[0_18px_45px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1.5 sm:px-8 sm:py-10 ${
                  index === 2 ? "sm:col-span-2 lg:col-span-1 sm:max-w-md sm:mx-auto lg:max-w-none w-full" : "w-full"
                }`}
              >
                <div className="grid size-[104px] place-items-center rounded-full bg-[#F7F3E9] transition-transform duration-300 group-hover:scale-105 sm:size-[120px]">
                  <Image
                    src={item.image}
                    alt=""
                    width={125}
                    height={128}
                    aria-hidden="true"
                    unoptimized
                    className="h-auto w-[78px] sm:w-[92px]"
                  />
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-[#103B3A] sm:text-2xl">
                  {t(`offers.items.${item.key}.title`)}
                </h3>
                <p className="mt-3 max-w-[300px] text-sm leading-6 text-[#65706D] sm:text-base sm:leading-7">
                  {t(`offers.items.${item.key}.description`)}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

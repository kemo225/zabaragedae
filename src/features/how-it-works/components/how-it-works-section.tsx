"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { StepCard } from "@/src/features/how-it-works/components/step-card";
import { stepsData } from "@/src/features/how-it-works/data/steps-data";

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

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const stepCardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function HowItWorksSection() {
  const t = useTranslations("HowItWorks");

  return (
    <section
      className="bg-[#0B3B3C] py-12 min-[380px]:py-16 md:py-20 lg:py-24"
      aria-labelledby="how-it-works-heading"
    >
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto w-full max-w-[1400px] px-4 min-[380px]:px-5 md:px-8 lg:px-10"
      >
        <header className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A659]"
          >
            {t("eyebrow")}
          </motion.p>
          <motion.h2
            variants={itemVariants}
            id="how-it-works-heading"
            className="mt-3 font-serif text-2xl min-[360px]:text-3xl font-bold leading-tight text-[#F8F9FA] sm:text-4xl md:text-[48px]"
          >
            {t("title")}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-4 max-w-[600px] text-[15px] leading-7 text-[#CBD5E1] md:text-base"
          >
            {t("description")}
          </motion.p>
        </header>

        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {stepsData.map((step) => (
            <motion.div
              key={step.id}
              variants={stepCardVariants}
              className="h-full"
            >
              <StepCard step={step} t={t} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

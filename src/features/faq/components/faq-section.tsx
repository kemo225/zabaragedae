"use client";

import { ArrowRight, ChevronDown, Sun } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { useQuestionsQuery } from "@/src/features/faq/api/get-questions";

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function FaqSkeleton() {
  return (
    <div className="flex flex-col gap-3.5">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-[70px] animate-pulse rounded-lg border border-[var(--color-faq-accent)]/40 bg-white shadow-sm"
        />
      ))}
    </div>
  );
}

export function FaqSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());
  const [hasUserToggled, setHasUserToggled] = useState(false);
  const locale = useLocale();
  const t = useTranslations("FAQ");
  const { data: questions, isLoading } = useQuestionsQuery({ pageSize: 4 });
  const allFaqsHref = `/${locale}/faq?open=all`;

  function toggleItem(id: number) {
    const isDefaultOpen = !hasUserToggled && questions?.[0]?.id === id;
    setHasUserToggled(true);
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(id) || isDefaultOpen) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[var(--color-faq-box)] px-3.5 py-12 min-[380px]:px-5 min-[380px]:py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-[var(--color-faq-accent)]/20 blur-3xl"
        style={{ borderRadius: "50%" }}
      />

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative mx-auto w-full max-w-[1280px]"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative flex w-[min(270px,calc(100vw-2rem))] min-[360px]:w-[min(310px,calc(100vw-2rem))] aspect-square items-center justify-center sm:w-[356px]">
              <div
                className="relative flex size-full items-center justify-center border border-[var(--color-ocean)]/45 bg-gradient-to-br from-white via-[var(--color-faq-box)] to-[var(--color-faq-accent)]/50 p-2.5 shadow-xl sm:p-3.5"
                style={{ borderRadius: "50%" }}
              >
                <svg
                  className="pointer-events-none absolute inset-0 size-full text-[var(--color-ocean)] opacity-20"
                  viewBox="0 0 360 360"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="180"
                    cy="180"
                    r="168"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  />
                  <polygon
                    points="180,4 184,12 180,20 176,12"
                    fill="currentColor"
                  />
                  <polygon
                    points="180,340 184,348 180,356 176,348"
                    fill="currentColor"
                  />
                  <polygon
                    points="4,180 12,176 20,180 12,184"
                    fill="currentColor"
                  />
                  <polygon
                    points="340,180 348,176 356,180 348,184"
                    fill="currentColor"
                  />
                </svg>

                <div
                  className="relative flex size-full flex-col items-center justify-center border-2 border-[var(--color-ocean)] bg-gradient-to-b from-white via-[var(--color-faq-box)] to-[var(--color-faq-box)] px-5 text-center shadow-inner sm:px-8"
                  style={{ borderRadius: "50%" }}
                >
                  <Sun
                    aria-hidden="true"
                    className="mb-2 size-5 text-[var(--color-ocean)]"
                    strokeWidth={1.7}
                  />
                  <p className="mb-1 max-w-[240px] font-montez text-[22px] font-normal leading-tight text-[var(--color-ocean)] sm:text-[28px]">
                    {t("subtitle")}
                  </p>
                  <h2 className="max-w-[250px] text-[24px] font-bold leading-tight tracking-tight text-[var(--color-deep-ocean)] sm:text-[30px]">
                    {t("title")}
                  </h2>
                  <div
                    aria-hidden="true"
                    className="my-3.5 flex items-center justify-center gap-1.5"
                  >
                    <span className="h-px w-5 bg-[var(--color-ocean)]/50" />
                    <span className="size-1.5 rotate-45 bg-[var(--color-ocean)]" />
                    <span className="h-px w-5 bg-[var(--color-ocean)]/50" />
                  </div>

                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="lg:col-span-7"
          >
            {isLoading ? (
              <FaqSkeleton />
            ) : (
              <div className="flex flex-col gap-3.5">
                {questions?.map((item, index) => {
                  const isOpen =
                    openItems.has(item.id) || (!hasUserToggled && index === 0);

                  return (
                    <motion.article
                      variants={itemVariants}
                      key={item.id}
                      data-open={isOpen}
                      className="faq-accordion-item relative overflow-hidden rounded-lg border border-[var(--color-faq-accent)]/50 bg-white shadow-sm transition-all duration-300 hover:border-[var(--color-ocean)]/70"
                    >
                      <span
                        aria-hidden="true"
                        className="faq-accordion-accent absolute bottom-0 left-0 top-0 w-1 origin-center scale-y-50 bg-[var(--color-ocean)] opacity-0 transition-all duration-300"
                      />

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[64px] sm:min-h-[70px] w-full items-center justify-between gap-2.5 rounded-lg px-3.5 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-ocean)] sm:gap-4 sm:px-6 sm:py-4"
                      >
                        <span className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-[var(--color-faq-accent)]/60 bg-[var(--color-faq-box)] font-serif text-xs font-bold text-[var(--color-ocean)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[14px] sm:text-base font-semibold leading-snug text-[var(--color-deep-ocean)]">
                            {item.text}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`faq-accordion-icon flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-faq-accent)]/50 bg-[var(--color-faq-box)] text-[var(--color-deep-ocean)] transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 border-[var(--color-ocean)] bg-[var(--color-ocean)] text-white"
                              : ""
                          }`}
                        >
                          <ChevronDown size={16} strokeWidth={2.2} />
                        </span>
                      </button>

                      <div
                        id={`faq-answer-${item.id}`}
                        aria-hidden={!isOpen}
                        className="faq-accordion-content"
                      >
                        <div className="faq-accordion-inner">
                          <p className="break-words pb-4 pl-3.5 pr-3.5 sm:pb-5 sm:pl-[3.65rem] sm:pr-6 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}

            <div className="mt-5 flex justify-center lg:justify-end">
              <Link
                href={allFaqsHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-deep-ocean)] underline decoration-[var(--color-ocean)]/50 underline-offset-4 transition-colors hover:text-[var(--color-ocean)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ocean)]"
              >
                <span>{t("showAll")}</span>
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

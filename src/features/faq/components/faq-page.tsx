"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { useQuestionsQuery, type Question } from "@/src/features/faq/api/get-questions";

function FaqPageSkeleton() {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-[72px] animate-pulse rounded-[14px] border border-[#E4E9E6] bg-[var(--color-faq-box)]"
        />
      ))}
    </div>
  );
}

export function FaqPage({
  expandAllOnLoad = false,
}: {
  expandAllOnLoad?: boolean;
}) {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());
  const { data: questions, isLoading, error } = useQuestionsQuery();
  const appliedExpandAllRef = useRef<Question[] | null>(null);
  const locale = useLocale();
  const t = useTranslations("FAQ");
  const a11yT = useTranslations("A11y");

  useEffect(() => {
    if (!expandAllOnLoad || !questions) return;
    if (appliedExpandAllRef.current === questions) return;

    appliedExpandAllRef.current = questions;
    setOpenItems(new Set(questions.map((item) => item.id)));
  }, [expandAllOnLoad, questions]);

  function toggleItem(id: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="page-typography">
      {/* Hero */}
      <section className="overflow-hidden bg-[var(--color-deep-ocean)]">
        <div className="page-hero relative mx-auto flex min-h-[140px] w-full max-w-[1440px] items-center px-4 pb-6 sm:min-h-[190px] sm:px-8 sm:pb-8 lg:min-h-[250px] lg:px-12 lg:pb-10">
          <div className="relative z-10">
            <p className="font-montez text-[18px] font-normal leading-[140%] text-[var(--color-faq-accent)] sm:text-[28px] lg:text-[34px]">
              {t("hero.subtitle")}
            </p>
            <h1 className="mt-2 text-[22px] min-[360px]:text-[24px] font-bold leading-[125%] text-white sm:text-[32px] lg:mt-3 lg:text-[40px]">
              {t("hero.title")}
            </h1>
          </div>
        </div>
      </section>

      {/* Breadcrumb + Content */}
      <section className="bg-white px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-10 lg:pb-24 lg:pt-12">
        <div className="mx-auto w-full max-w-[960px]">
          {/* Breadcrumb */}
          <nav
            aria-label={a11yT("breadcrumb")}
            className="mb-8 flex flex-wrap items-center justify-center gap-2 text-center text-[13px] leading-[160%] text-[#6d7280] sm:mb-10 sm:text-sm"
          >
            <Link
              href={`/${locale}`}
              className="transition-colors hover:text-[var(--color-ocean)]"
            >
              {t("breadcrumb.home")}
            </Link>
            <span aria-hidden="true"> &gt; </span>
            <span className="font-medium text-[var(--color-ocean)]">
              {t("breadcrumb.faq")}
            </span>
          </nav>

          {/* Section title */}
          <div className="mb-8 sm:mb-10">
            <h2 className="text-[26px] font-bold leading-[125%] text-[var(--color-deep-ocean)] sm:text-[32px] lg:text-[36px]">
              {t("allQuestions")}
            </h2>
            <div className="mt-3 h-1 w-16 bg-[var(--color-ocean)]" />
          </div>

          {/* Content */}
          {isLoading ? (
            <FaqPageSkeleton />
          ) : error ? (
            <p className="border border-red-200 bg-red-50 px-6 py-8 text-center text-sm text-red-600 sm:text-base">
              {t("error")}
            </p>
          ) : (
            <div className="flex flex-col gap-4 sm:gap-5">
              {questions?.map((item) => {
                const isOpen = openItems.has(item.id);

                return (
                  <article
                    key={item.id}
                    data-open={isOpen}
                    className="faq-accordion-item overflow-hidden rounded-[14px] border border-[#E4E9E6] bg-[var(--color-faq-box)] transition-colors duration-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[64px] sm:min-h-[72px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-[15px] font-semibold leading-[150%] text-[var(--color-deep-ocean)] transition-colors hover:text-[var(--color-seaweed-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ocean)] sm:px-7 sm:text-[18px] lg:text-[19px]"
                    >
                      <span className="min-w-0">{item.text}</span>
                      <ChevronDown
                        size={22}
                        strokeWidth={2.3}
                        className={`shrink-0 text-[var(--color-ocean)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-answer-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[75ch] break-words border-t border-[#E4E9E6] px-5 pb-6 pt-4 text-[15px] font-normal leading-[175%] text-[var(--color-muted)] sm:px-7 sm:pb-7 sm:text-base">
                            {item.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

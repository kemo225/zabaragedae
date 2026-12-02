"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { AppLocale } from "@/src/i18n/locales";

import { BlogsGrid } from "./blogs-grid";
import { BlogsHero } from "./blogs-hero";

export function BlogsPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("BlogsPage");
  const a11yT = useTranslations("A11y");

  return (
    <div className="page-typography min-h-screen bg-[#F8FAFC]">
      <BlogsHero />

      <div className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
        {/* Breadcrumb */}
        <nav
          aria-label={a11yT("breadcrumb")}
          className="mb-8 flex flex-wrap items-center justify-center gap-x-2 text-[13px] leading-[160%] text-[#6d7280] sm:text-sm"
        >
          <Link href={`/${locale}`} className="transition-colors hover:text-[var(--color-ocean)]">
            {t("breadcrumb.home")}
          </Link>
          <span aria-hidden="true"> &gt; </span>
          <span className="font-medium text-[var(--color-ocean)]">{t("breadcrumb.blogs")}</span>
        </nav>

        {/* Grid */}
        <BlogsGrid />
      </div>
    </div>
  );
}

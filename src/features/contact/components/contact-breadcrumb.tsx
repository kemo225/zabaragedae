"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import type { AppLocale } from "@/src/i18n/locales";

export function ContactBreadcrumb() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("ContactPage.breadcrumb");
  const a11yT = useTranslations("A11y");

  return (
    <nav className="bg-white py-4" aria-label={a11yT("breadcrumb")}>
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
            {t("contact")}
          </span>
        </div>
      </div>
    </nav>
  );
}

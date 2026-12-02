"use client";

import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import { BrandLockup } from "@/src/features/layout/brand-lockup";
import { FacebookIcon, InstagramIcon } from "@/src/shared/components/icons";
import { usePublicSettingQuery } from "@/src/features/settings/hooks";

const DEFAULT_PHONE = "+20 109 394 3595";
const DEFAULT_EMAIL = "info@sunnyside-tours.com";
const DEFAULT_INSTAGRAM = "https://www.instagram.com/sunny_side_tours";
const DEFAULT_FACEBOOK =
  "https://www.facebook.com/people/SunnySide-Tours/61590996990350";

function normalizeSocialUrl(value: string | undefined, platform: "Instagram" | "Facebook") {
  if (!value?.trim()) {
    return platform === "Instagram" ? DEFAULT_INSTAGRAM : DEFAULT_FACEBOOK;
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  const handle = value.trim().replace(/^@/, "").replace(/^\/+|\/+$/g, "");
  if (platform === "Instagram") {
    return `https://www.instagram.com/${handle}`;
  }
  return `https://www.facebook.com/${handle}`;
}

export function Footer() {
  const locale = useLocale();
  const t = useTranslations("SiteExtras.Footer");
  const socialT = useTranslations("Footer");
  const phoneSetting = usePublicSettingQuery("Phone");
  const emailSetting = usePublicSettingQuery("Email");
  const instagramSetting = usePublicSettingQuery("Instagram");
  const facebookSetting = usePublicSettingQuery("Facebook");

  const phoneValue = phoneSetting.data?.value?.trim() || DEFAULT_PHONE;
  const emailValue = emailSetting.data?.value?.trim() || DEFAULT_EMAIL;
  const telHref = `tel:${phoneValue.replace(/[^\d+]/g, "")}`;
  const instagramUrl = normalizeSocialUrl(
    instagramSetting.data?.value,
    "Instagram",
  );
  const facebookUrl = normalizeSocialUrl(
    facebookSetting.data?.value,
    "Facebook",
  );

  function getLocalizedHref(href: string) {
    if (href === "/") return `/${locale}`;
    return `/${locale}${href}`;
  }

  const exploreLinks = [
    { label: t("exploreLinks.home"), href: "/" },
    { label: t("exploreLinks.tours"), href: "/trips" },
    { label: t("exploreLinks.seaTrips"), href: "/trips" },
    { label: t("exploreLinks.desertSafari"), href: "/trips" },
    { label: t("exploreLinks.about"), href: "/About" },
  ];
  return (
    <footer className="relative isolate overflow-hidden bg-[#0D3B38] px-4 min-[380px]:px-5 pb-7 pt-12 min-[380px]:pt-14 text-white sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 z-0 size-[32rem] rounded-full border border-[#E5C78E]/10"
      >
        <div className="absolute inset-8 rounded-full border border-[#E5C78E]/[0.06]" />
        <div className="absolute inset-16 rounded-full border border-[#E5C78E]/[0.05]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div
          aria-hidden="true"
          className="mb-12 h-px bg-gradient-to-r from-transparent via-[#CFA45A]/60 to-transparent"
        />

        <div className="grid gap-x-10 gap-y-12 border-b border-white/10 pb-12 md:grid-cols-2 xl:grid-cols-[1.25fr_0.9fr_1.25fr] xl:gap-14 xl:pb-14">
          <div className="max-w-[360px]">
            <Link
              href={getLocalizedHref("/")}
              aria-label={t("homeLabel")}
              className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0D3B38]"
            >
              <BrandLockup />
            </Link>
            <p className="mt-5 max-w-[340px] text-sm leading-7 text-white/70">
              {t("companyDescription")}
            </p>
          </div>

          <nav aria-label={t("exploreTitle")}>
            <h2 className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#E5C78E]">
              <span>{t("exploreTitle")}</span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
            </h2>
            <ul className="flex flex-col gap-1">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={getLocalizedHref(item.href)}
                    className="group flex min-h-10 items-center justify-between gap-3 text-sm text-white/70 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
                  >
                    {item.label}
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-[#CFA45A]/70 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 min-[380px]:p-5 sm:p-6">
            <h2 className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#E5C78E]">
              <span>{t("officeTitle")}</span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
            </h2>
            <address className="flex flex-col gap-4 not-italic text-sm text-white/70">
              <p className="flex items-start gap-3 leading-6">
                <MapPin
                  size={17}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#CFA45A]"
                />
                <span>{t("address")}</span>
              </p>
              <a
                href={telHref}
                className="flex min-h-8 items-center gap-3 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
              >
                <Phone
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#CFA45A]"
                />
                {phoneValue}
              </a>
              <a
                href={`mailto:${emailValue}`}
                className="flex min-h-8 items-center gap-3 break-all transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
              >
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#CFA45A]"
                />
                {emailValue}
              </a>
            </address>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
                {socialT("followUs")}
              </p>
              <div className="flex gap-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("visitInstagram")}
                  className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[#E5C78E] transition-colors hover:border-[#CFA45A] hover:bg-[#CFA45A] hover:text-[#0D3B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
                >
                  <InstagramIcon className="size-[18px]" />
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("visitFacebook")}
                  className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[#E5C78E] transition-colors hover:border-[#CFA45A] hover:bg-[#CFA45A] hover:text-[#0D3B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E]"
                >
                  <FacebookIcon className="size-[18px]" />
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[11px] leading-5 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>
          <p className="text-[#E5C78E]/75">{t("tagline")}</p>
        </div>
      </div>
    </footer>
  );
}

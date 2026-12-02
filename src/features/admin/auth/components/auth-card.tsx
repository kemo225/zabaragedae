import Image from "next/image";
import { useTranslations } from "next-intl";

import { BrandLockup } from "@/src/features/layout/brand-lockup";

export function AuthCard({
  children,
  eyebrow,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const t = useTranslations("Admin.auth.brand");
  return (
    <section className="grid min-h-screen bg-[var(--palette-soft-alabaster)] lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden min-h-screen overflow-hidden bg-[#0D3B38] lg:block">
        <Image
          src="/Hero/boat.webp"
          alt={t("imageAlt")}
          fill
          priority
          sizes="55vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(13,59,56,0.9),rgba(13,59,56,0.58)_55%,rgba(13,59,56,0.25))]" />
        <div className="relative z-10 flex min-h-screen flex-col justify-between p-10 text-white xl:p-14">
          <div>
            <BrandLockup />
            <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C78E]">
              {t("workspace")}
            </p>
          </div>
          <div className="max-w-[560px]">
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl xl:text-6xl">
              {t("title")}
            </h1>
            <p className="mt-5 max-w-[480px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              {t("description")}
            </p>
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
            {t("location")}
          </p>
        </div>
      </div>

      <div className="flex min-h-screen flex-col px-5 pb-8 pt-5 sm:px-8 lg:items-center lg:justify-center lg:px-10 lg:py-12">
        <div className="-mx-5 mb-8 flex min-h-[76px] items-center border-b border-[#CFA45A]/25 bg-[#0D3B38] px-5 text-white shadow-[0_6px_20px_rgba(0,0,0,0.12)] sm:-mx-8 sm:px-8 lg:hidden">
          <BrandLockup />
        </div>
        <div className="w-full max-w-[460px] rounded-md border border-[#0D3B38]/10 bg-white p-6 shadow-[0_20px_60px_rgba(13,59,56,0.1)] sm:p-9">
          <div className="mb-8">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A77D36] sm:text-xs">
              {eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.02em] text-[#0D3B38] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#525B5A] sm:text-base">
              {subtitle}
            </p>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

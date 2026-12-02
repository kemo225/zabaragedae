import { Suspense } from "react";
import { TripsPage } from "@/src/features/tours/components/trips-page";
import { getPageMetadata } from "@/src/i18n/metadata";
import { isAppLocale } from "@/src/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isAppLocale(locale) ? getPageMetadata(locale, "trips", "/trips") : {};
}

export default function Page() {
  return (
    <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#003A5A] border-t-transparent" /></div>}>
      <TripsPage />
    </Suspense>
  );
}

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

interface TripHeaderProps {
  tripName: string;
}

export function TripHeader({ tripName }: TripHeaderProps) {
  const locale = useLocale();
  const navT = useTranslations("Navigation");

  return (
    <nav className="bg-white py-4 lg:py-6" aria-label={navT("breadcrumbLabel")}>
      <div className="mx-auto w-full px-5 md:px-8 lg:max-w-[1200px] lg:px-10">
        <div className="flex min-w-0 items-center justify-center gap-2 text-sm">
          <Link
            href={`/${locale}`}
            className="text-[#6B7280] transition-colors hover:text-[#003A5A]"
          >
            {navT("home")}
          </Link>
          <span className="text-[#6B7280]">&gt;</span>
          <Link
            href={`/${locale}/trips`}
            className="shrink-0 text-[#6B7280] transition-colors hover:text-[#003A5A]"
          >
            {navT("trips")}
          </Link>
          <span className="text-[#6B7280]">&gt;</span>
          <span className="min-w-0 max-w-[45vw] truncate font-semibold text-[#003A5A] sm:max-w-[60vw]">
            {tripName}
          </span>
        </div>
      </div>
    </nav>
  );
}

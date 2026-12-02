"use client";

import {
  BarChart3,
  CalendarDays,
  Loader2,
  RefreshCw,
  ReceiptText,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { useReportQuery } from "@/src/features/admin/reports/hooks";
import type { ReportPeriod } from "@/src/features/admin/reports/types";

const reportPeriods: Array<{ labelKey: "daily" | "monthly" | "yearly"; value: ReportPeriod }> = [
  { labelKey: "daily", value: "daily" },
  { labelKey: "monthly", value: "monthly" },
  { labelKey: "yearly", value: "yearly" },
];

function formatInteger(value: number | undefined, locale: string) {
  return new Intl.NumberFormat(locale).format(value ?? 0);
}

function formatDecimal(value: number | undefined, locale: string) {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value ?? 0);
}

export function AdminDashboardPage() {
  const locale = useLocale();
  const t = useTranslations("Admin.dashboard");
  const [activePeriod, setActivePeriod] = useState<ReportPeriod>("daily");
  const reportQuery = useReportQuery(activePeriod);
  const report = reportQuery.data?.data;
  const topTrips = useMemo(() => report?.topTrips ?? [], [report?.topTrips]);
  const maxTripBookings = useMemo(
    () =>
      Math.max(
        ...topTrips.map((trip) => trip.bookingCount).filter((count) => count > 0),
        1,
      ),
    [topTrips],
  );

  const metrics = [
    {
      labelKey: "totalBookings",
      value: formatInteger(report?.totalBookings, locale),
      icon: ReceiptText,
      accent: "bg-[#F3E9D4] text-[#0D3B38]",
    },
    {
      labelKey: "totalRevenue",
      value: formatDecimal(report?.totalRevenue, locale),
      icon: TrendingUp,
      accent: "bg-[#E5EFEB] text-[#145E52]",
    },
    {
      labelKey: "newCustomers",
      value: formatInteger(report?.newCustomers, locale),
      icon: Users,
      accent: "bg-[#F3E9D4] text-[#0D3B38]",
    },
  ];

  return (
    <div className="space-y-7 sm:space-y-9">
      <div className="flex flex-col gap-5 border-b border-[#0D3B38]/10 pb-6 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A77D36] sm:text-xs">
            {t("eyebrow")}
          </p>
          <h1 className="mt-2 font-serif text-[34px] font-medium leading-tight tracking-[-0.03em] text-[#0D3B38] sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-3 max-w-[680px] text-sm leading-7 text-[#525B5A] sm:text-base">
            {t("description")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex max-w-full rounded-md border border-[#0D3B38]/10 bg-white p-1 shadow-[0_10px_28px_rgba(13,59,56,0.08)]">
            {reportPeriods.map((period) => {
              const isActive = activePeriod === period.value;

              return (
                <button
                  aria-pressed={isActive}
                  className={`rounded-sm px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
                    isActive
                      ? "bg-[#CFA45A] text-[#0D3B38] shadow-sm"
                      : "text-[#525B5A] hover:bg-[#F8F9F8] hover:text-[#0D3B38]"
                  }`}
                  key={period.value}
                  onClick={() => setActivePeriod(period.value)}
                  type="button"
                >
                  {t(period.labelKey)}
                </button>
              );
            })}
          </div>

          <button
            aria-label={t("refresh")}
            className="grid size-11 shrink-0 place-items-center rounded-sm border border-[#CFA45A]/45 bg-white text-[#0D3B38] shadow-[0_10px_28px_rgba(13,59,56,0.08)] transition hover:border-[#CFA45A] hover:bg-[#F3E9D4] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={reportQuery.isFetching}
            onClick={() => reportQuery.refetch()}
            type="button"
          >
            <RefreshCw
              className={reportQuery.isFetching ? "animate-spin" : undefined}
              size={19}
            />
          </button>
        </div>
      </div>

      {reportQuery.isError ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {reportQuery.error instanceof Error
            ? reportQuery.error.message
            : t("unable")}
        </div>
      ) : null}

      <section className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              className="rounded-md border border-[#0D3B38]/10 border-t-2 border-t-[#CFA45A] bg-white p-5 shadow-[0_12px_30px_rgba(13,59,56,0.08)] transition-shadow hover:shadow-[0_16px_36px_rgba(13,59,56,0.12)] sm:p-6"
              key={metric.labelKey}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#525B5A] sm:text-sm">
                    {t(metric.labelKey)}
                  </p>
                  <p className="mt-3 min-h-10 font-serif text-3xl font-medium tracking-[-0.03em] text-[#0D3B38] sm:text-4xl">
                    {reportQuery.isLoading ? "-" : metric.value}
                  </p>
                </div>
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-sm ${metric.accent}`}
                >
                  <Icon size={21} />
                </span>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <div className="min-w-0 rounded-md border border-[#0D3B38]/10 bg-white p-4 shadow-[0_12px_30px_rgba(13,59,56,0.08)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D3B38]/10 pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A77D36]">
                {t("topTrips")}
              </p>
              <h2 className="mt-1 font-serif text-xl font-medium text-[#0D3B38] sm:text-2xl">
                {t("bookingLeaders")}
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-sm bg-[#F3E9D4] px-3 py-2 text-xs font-bold text-[#0D3B38]">
              <Trophy size={16} />
              {t(reportPeriods.find((period) => period.value === activePeriod)?.labelKey ?? "daily")}
            </span>
          </div>

          <div className="mt-5 min-h-[260px]">
            {reportQuery.isLoading ? (
              <div className="flex h-[260px] items-center justify-center gap-3 text-sm font-semibold text-[#525B5A]">
                <Loader2 className="animate-spin text-[#CFA45A]" size={20} />
                {t("loading")}
              </div>
            ) : topTrips.length > 0 ? (
              <div className="space-y-4">
                {topTrips.map((trip, index) => {
                  const title = trip.tripTitle?.trim() || t("untitledTrip");
                  const width = Math.max(
                    8,
                    (trip.bookingCount / maxTripBookings) * 100,
                  );

                  return (
                    <div
                      className="rounded-sm border border-[#0D3B38]/10 bg-[#F8F9F8] p-4"
                      key={`${title}-${index}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#0D3B38]">
                            {index + 1}. {title}
                          </p>
                          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#707B77]">
                            {formatInteger(trip.bookingCount, locale)} {t("bookings")}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E4E9E6]">
                        <div
                          className="h-full rounded-full bg-[#CFA45A]"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex h-[260px] flex-col items-center justify-center rounded-sm border border-dashed border-[#0D3B38]/20 bg-[#F8F9F8] px-5 text-center">
                <BarChart3
                  className="text-[#CFA45A]"
                  size={34}
                  strokeWidth={1.8}
                />
                <p className="mt-4 font-serif text-lg font-medium text-[#0D3B38]">
                  {t("noTopTrips")}
                </p>
                <p className="mt-2 max-w-[340px] text-sm leading-6 text-[#525B5A]">
                  {t("topTripsHelp")}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 rounded-md border border-[#0D3B38]/10 bg-white p-4 shadow-[0_12px_30px_rgba(13,59,56,0.08)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A77D36]">
                {t("currentReport")}
              </p>
              <h2 className="mt-1 max-w-[32ch] font-serif text-xl font-medium text-[#0D3B38] sm:text-2xl">
                {reportQuery.data?.message ?? t("reportSummary")}
              </h2>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[#F3E9D4] text-[#0D3B38]">
              <CalendarDays size={21} />
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {metrics.map((metric) => (
              <div
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#0D3B38]/10 bg-[#F8F9F8] px-3 py-3 sm:px-4"
                key={`summary-${metric.labelKey}`}
              >
                <span className="text-xs font-semibold text-[#525B5A] sm:text-sm">
                  {t(metric.labelKey)}
                </span>
                <span className="text-sm font-bold text-[#0D3B38] sm:text-base">
                  {reportQuery.isLoading ? "-" : metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

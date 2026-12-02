"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

import { useTripsInfiniteQuery } from "@/src/features/tours/api/get-trips";
import { TripsBreadcrumb } from "./trips-breadcrumb";
import { TripsGrid } from "./trips-grid";
import { TripsHero } from "./trips-hero";
import { TripsSidebar } from "./trips-sidebar";
import { TripsToolbar } from "./trips-toolbar";
import { useIsHydrated } from "@/src/shared/hooks/use-is-hydrated";

export function TripsPage() {
  const searchParams = useSearchParams();
  const t = useTranslations("TripsPage");
  const isHydrated = useIsHydrated();

  // Seed initial filter from URL query param (e.g. from Destinations page)
  const initialDestinationId = searchParams.get("destinationId")
    ? Number(searchParams.get("destinationId"))
    : undefined;

  const initialTypeId = searchParams.get("typeId")
    ? Number(searchParams.get("typeId"))
    : undefined;

  // Filter state
  const [filters, setFilters] = useState<{
    destinationId?: number;
    minPrice?: number;
    maxPrice?: number;
    typeId?: number;
    searchItem?: string;
  }>({ destinationId: initialDestinationId, typeId: initialTypeId });
  const pendingPageScrollRef = useRef<number | null>(null);

  // Debounce the search input to avoid spamming the API
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setFilters((prev) => ({ ...prev, searchItem: searchInput || undefined }));
    }, 500);
    return () => clearTimeout(handler);
  }, [searchInput]);

  // Sync destinationId and typeId from URL whenever they change
  useEffect(() => {
    const destId = searchParams.get("destinationId");
    const typeId = searchParams.get("typeId");
    const frame = window.requestAnimationFrame(() => {
      setFilters((prev) => ({
        ...prev,
        destinationId: destId ? Number(destId) : undefined,
        typeId: typeId ? Number(typeId) : undefined,
      }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [searchParams]);

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useTripsInfiniteQuery({
    destinationId: filters.destinationId,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    typeId: filters.typeId,
    searchItem: filters.searchItem,
    pageSize: 9,
  });

  const trips = isHydrated ? data?.pages.flat() ?? [] : [];

  useEffect(() => {
    const pageIndex = pendingPageScrollRef.current;
    if (pageIndex === null || !data || data.pages.length <= pageIndex) return;

    const firstNewTrip = data.pages[pageIndex]?.[0];
    if (firstNewTrip) {
      document
        .getElementById(`trip-card-${firstNewTrip.id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    pendingPageScrollRef.current = null;
  }, [data]);

  const handleShowMore = () => {
    pendingPageScrollRef.current = data?.pages.length ?? 0;
    void fetchNextPage();
  };

  const clearFilters = () => {
    setFilters({});
    setSearchInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <TripsHero />
      <TripsBreadcrumb />

      <section className="bg-[#F8FAF9] py-8 lg:py-12">
        <div className="mx-auto w-full px-4 min-[380px]:px-5 md:px-8 lg:max-w-[1400px] lg:px-10">
          <div className="flex flex-col gap-6">
            <TripsSidebar
              filters={filters}
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              setFilters={setFilters}
              onClearFilters={clearFilters}
            />

            <div className="w-full">
              <TripsToolbar totalCount={trips?.length || 0} />
              <TripsGrid
                trips={trips}
                isLoading={!isHydrated || isLoading}
                error={isHydrated && trips.length === 0 ? error : null}
              />

              {isHydrated &&
                !isLoading &&
                (hasNextPage || isFetchNextPageError) && (
                <div className="mt-10 flex flex-col items-center gap-3">
                  {isFetchNextPageError && (
                    <p
                      className="text-sm font-medium text-red-700"
                      role="alert"
                    >
                      {t("grid.error")}
                    </p>
                  )}
                  <motion.button
                    type="button"
                    onClick={handleShowMore}
                    disabled={isFetchingNextPage}
                    whileHover={isFetchingNextPage ? undefined : { y: -2 }}
                    whileTap={isFetchingNextPage ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#004560] px-8 py-3 text-sm font-semibold text-white shadow-md shadow-[#004560]/20 transition-colors hover:bg-[#006993] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69DD84] focus-visible:ring-offset-2"
                  >
                    {isFetchingNextPage
                      ? t("showMore.loading")
                      : t("showMore.button")}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={isFetchingNextPage ? "animate-bounce" : ""}
                    />
                  </motion.button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

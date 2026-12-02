"use client";

import {
  Check,
  ChevronDown,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Tags,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";
import { fadeUpVariants } from "@/src/shared/animations/motion-variants";
import { useIsHydrated } from "@/src/shared/hooks/use-is-hydrated";

interface TripsSidebarProps {
  filters: {
    destinationId?: number;
    minPrice?: number;
    maxPrice?: number;
    typeId?: number;
    searchItem?: string;
  };
  searchInput: string;
  setSearchInput: (value: string) => void;
  setFilters: React.Dispatch<
    React.SetStateAction<{
      destinationId?: number;
      minPrice?: number;
      maxPrice?: number;
      typeId?: number;
      searchItem?: string;
    }>
  >;
  onClearFilters: () => void;
}

export function TripsSidebar({
  filters,
  searchInput,
  setSearchInput,
  setFilters,
  onClearFilters,
}: TripsSidebarProps) {
  const { data: destinations } = useDestinationsQuery(false);
  const { data: tripTypes } = useTripTypesQuery();
  const isHydrated = useIsHydrated();
  const t = useTranslations("TripsPage.sidebar");
  const tToolbar = useTranslations("TripsPage.toolbar");

  const hasActiveFilters = Boolean(
    searchInput ||
      filters.searchItem ||
      filters.destinationId ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined ||
      filters.typeId,
  );
  const activeFilterCount = [
    Boolean(searchInput || filters.searchItem),
    Boolean(filters.destinationId),
    Boolean(filters.minPrice !== undefined || filters.maxPrice !== undefined),
    Boolean(filters.typeId),
  ].filter(Boolean).length;

  const activeDestination = destinations?.find(
    (destination) => destination.id === filters.destinationId,
  );
  const activeTripType = tripTypes?.find(
    (tripType) => tripType.id === filters.typeId,
  );
  const [openDestination, setOpenDestination] = useState(false);
  const [openTripType, setOpenTripType] = useState(false);
  const destinationRef = useRef<HTMLDivElement>(null);
  const tripTypeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function closeDropdowns(event: MouseEvent) {
      const target = event.target as Node;
      if (!destinationRef.current?.contains(target)) setOpenDestination(false);
      if (!tripTypeRef.current?.contains(target)) setOpenTripType(false);
    }

    document.addEventListener("mousedown", closeDropdowns);
    return () => document.removeEventListener("mousedown", closeDropdowns);
  }, []);

  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className="relative w-full rounded-2xl border border-[#DEE7E6] bg-white p-3.5 shadow-[0_20px_45px_-30px_rgba(13,59,56,0.28)] min-[390px]:p-4 sm:rounded-[22px] sm:p-5 lg:px-10 lg:py-7"
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#69DD84] via-[#69DD84] to-[#69DD84]" />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 sm:mb-5">
        <h2 className="flex min-w-0 items-center gap-2 text-[17px] font-bold text-[#0D3B38] min-[390px]:gap-3 min-[390px]:text-[20px] sm:text-[22px]">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#0D3B38] text-white shadow-sm min-[390px]:size-10">
            <SlidersHorizontal size={15} aria-hidden="true" />
          </span>
          <span className="truncate">
            {t("filterTitle")}
            {activeFilterCount > 0 && (
              <span className="ml-2 inline-flex size-5 min-[390px]:size-6 items-center justify-center rounded-full bg-[#CFA45A] text-[11px] min-[390px]:text-xs text-[#0D3B38]">
                {activeFilterCount}
              </span>
            )}
          </span>
        </h2>
        <button
          type="button"
          onClick={() => {
            setOpenDestination(false);
            setOpenTripType(false);
            onClearFilters();
          }}
          disabled={!hasActiveFilters}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#DDE6E5] px-2.5 text-[11px] font-semibold text-[#9AA0A0] transition-colors hover:border-[#CFA45A] hover:bg-[#FFF9ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA45A] disabled:cursor-not-allowed disabled:opacity-80 min-[390px]:min-h-10 min-[390px]:px-3.5 min-[390px]:text-xs sm:min-w-[150px] sm:justify-center sm:text-sm"
        >
          <RotateCcw size={13} aria-hidden="true" />
          {t("clearAll")}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr]">
        <div className="relative md:col-span-2 lg:col-span-1">
          <Search
            size={17}
            aria-hidden="true"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[#7E9A99]"
          />
          <input
            type="text"
            placeholder={tToolbar("searchPlaceholder")}
            aria-label={tToolbar("searchPlaceholder")}
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="h-[68px] w-full rounded-[14px] border border-[#DDE7E6] bg-[#FAFCFC] py-2 pl-11 pr-11 text-base font-medium text-[#1F3433] outline-none transition placeholder:text-[16px] placeholder:text-[#7E8D9A] focus:border-[#69DD84] focus:bg-white focus:ring-4 focus:ring-[#69DD84]/10 sm:text-sm"
          />
          {searchInput && (
            <button
              type="button"
              aria-label={t("clearAll")}
              onClick={() => setSearchInput("")}
              className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[#647674] transition-colors hover:bg-[#EAF1F1] hover:text-[#0D3B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA45A]"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex min-h-[68px] min-w-0 flex-col justify-center rounded-[14px] border border-[#DDE7E6] bg-[#FAFCFC] px-4 py-2.5">
          <label
            htmlFor="trips-destination"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.06em] text-[#5F7471] min-[390px]:text-[11px] sm:tracking-[0.08em]"
          >
            <MapPin size={14} className="text-[#CFA45A]" />
            {t("destination")}
          </label>
          <div ref={destinationRef} className="relative">
            <button
              id="trips-destination"
              type="button"
              disabled={!isHydrated}
              aria-haspopup="listbox"
              aria-expanded={openDestination}
              onClick={() => setOpenDestination((open) => !open)}
              className="flex h-9 w-full items-center justify-between gap-2 rounded-lg border-0 bg-transparent pr-1 text-left text-base font-semibold text-[#1F3433] outline-none transition hover:text-[#0D3B38] focus-visible:ring-2 focus-visible:ring-[#69DD84]/40 disabled:cursor-wait md:text-[15px]"
            >
              <span className="truncate">
                {activeDestination?.name ?? t("anyDestination")}
              </span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`shrink-0 text-[#0D3B38] transition-transform ${openDestination ? "rotate-180" : ""}`}
              />
            </button>
            {openDestination && (
              <div
                role="listbox"
                aria-label={t("destination")}
                className="absolute left-0 top-[calc(100%+12px)] z-50 max-h-[280px] w-full min-w-[200px] max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-2xl border border-[#DDE7E6] bg-white p-2 shadow-[0_18px_44px_-12px_rgba(13,59,56,0.28)]"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={!filters.destinationId}
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, destinationId: undefined }));
                    setOpenDestination(false);
                  }}
                  className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold transition-colors ${
                    !filters.destinationId
                      ? "bg-[#EEF8F3] text-[#0D3B38]"
                      : "text-[#4F6260] hover:bg-[#F5F8F7] hover:text-[#0D3B38]"
                  }`}
                >
                  {t("anyDestination")}
                  {!filters.destinationId && <Check size={16} aria-hidden="true" />}
                </button>
                {destinations?.map((destination) => (
                  <button
                    key={destination.id}
                    type="button"
                    role="option"
                    aria-selected={filters.destinationId === destination.id}
                    onClick={() => {
                      setFilters((prev) => ({
                        ...prev,
                        destinationId: destination.id,
                      }));
                      setOpenDestination(false);
                    }}
                    className={`mt-1 flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold transition-colors ${
                      filters.destinationId === destination.id
                        ? "bg-[#EEF8F3] text-[#0D3B38]"
                        : "text-[#4F6260] hover:bg-[#F5F8F7] hover:text-[#0D3B38]"
                    }`}
                  >
                    <span className="truncate pr-3">{destination.name}</span>
                    {filters.destinationId === destination.id && (
                      <Check size={16} aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex min-h-[68px] min-w-0 flex-col justify-center rounded-[14px] border border-[#DDE7E6] bg-[#FAFCFC] px-4 py-2.5">
          <label
            htmlFor="trips-type"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.06em] text-[#5F7471] min-[390px]:text-[11px] sm:tracking-[0.08em]"
          >
            <Tags size={14} className="text-[#CFA45A]" />
            {t("tripsTypes")}
          </label>
          <div ref={tripTypeRef} className="relative">
            <button
              id="trips-type"
              type="button"
              disabled={!isHydrated}
              aria-haspopup="listbox"
              aria-expanded={openTripType}
              onClick={() => setOpenTripType((open) => !open)}
              className="flex h-9 w-full items-center justify-between gap-2 rounded-lg border-0 bg-transparent pr-1 text-left text-base font-semibold text-[#1F3433] outline-none transition hover:text-[#0D3B38] focus-visible:ring-2 focus-visible:ring-[#69DD84]/40 disabled:cursor-wait md:text-[15px]"
            >
              <span className="truncate">
                {activeTripType?.name ?? t("allTrips")}
              </span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`shrink-0 text-[#0D3B38] transition-transform ${openTripType ? "rotate-180" : ""}`}
              />
            </button>
            {openTripType && (
              <div
                role="listbox"
                aria-label={t("tripsTypes")}
                className="absolute left-0 top-[calc(100%+12px)] z-50 max-h-[280px] w-full min-w-[200px] max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-2xl border border-[#DDE7E6] bg-white p-2 shadow-[0_18px_44px_-12px_rgba(13,59,56,0.28)]"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={!filters.typeId}
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, typeId: undefined }));
                    setOpenTripType(false);
                  }}
                  className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold transition-colors ${
                    !filters.typeId
                      ? "bg-[#EEF8F3] text-[#0D3B38]"
                      : "text-[#4F6260] hover:bg-[#F5F8F7] hover:text-[#0D3B38]"
                  }`}
                >
                  {t("allTrips")}
                  {!filters.typeId && <Check size={16} aria-hidden="true" />}
                </button>
                {tripTypes?.map((tripType) => (
                  <button
                    key={tripType.id}
                    type="button"
                    role="option"
                    aria-selected={filters.typeId === tripType.id}
                    onClick={() => {
                      setFilters((prev) => ({
                        ...prev,
                        typeId: tripType.id,
                      }));
                      setOpenTripType(false);
                    }}
                    className={`mt-1 flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold transition-colors ${
                      filters.typeId === tripType.id
                        ? "bg-[#EEF8F3] text-[#0D3B38]"
                        : "text-[#4F6260] hover:bg-[#F5F8F7] hover:text-[#0D3B38]"
                    }`}
                  >
                    <span className="truncate pr-3">{tripType.name}</span>
                    {filters.typeId === tripType.id && (
                      <Check size={16} aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid min-h-[64px] sm:min-h-[68px] grid-cols-[1fr_auto_1fr] items-end gap-1.5 min-[390px]:gap-2 rounded-[14px] border border-[#DDE7E6] bg-[#FAFCFC] px-3 min-[390px]:px-4 py-2.5">
          <div className="min-w-0">
            <label
              htmlFor="trips-min-price"
              className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#5F7471] min-[390px]:text-[11px] sm:tracking-[0.08em]"
            >
              {t("min")}
            </label>
            <div className="relative mt-0.5">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-[#CFA45A]">
                €
              </span>
              <input
                id="trips-min-price"
                type="number"
                min="0"
                placeholder={t("min")}
                value={filters.minPrice || ""}
                aria-label={t("min")}
                onChange={(event) =>
                  setFilters((prev) => ({
                    ...prev,
                    minPrice: event.target.value
                      ? Number(event.target.value)
                      : undefined,
                  }))
                }
                className="h-10 w-full min-w-0 rounded-lg border-0 bg-transparent pl-6 pr-1 text-sm font-semibold text-[#1F3433] outline-none placeholder:text-[13px] placeholder:text-[#9AABA8] focus:ring-2 focus:ring-[#CFA45A]/30 md:text-sm"
              />
            </div>
          </div>
          <span className="pb-2 text-xs font-bold text-[#8A9A97]">
            {t("to")}
          </span>
          <div className="min-w-0">
            <label
              htmlFor="trips-max-price"
              className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#5F7471] min-[390px]:text-[11px] sm:tracking-[0.08em]"
            >
              {t("max")}
            </label>
            <div className="relative mt-0.5">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-[#CFA45A]">
                €
              </span>
              <input
                id="trips-max-price"
                type="number"
                min="0"
                placeholder={t("max")}
                value={filters.maxPrice || ""}
                aria-label={t("max")}
                onChange={(event) =>
                  setFilters((prev) => ({
                    ...prev,
                    maxPrice: event.target.value
                      ? Number(event.target.value)
                      : undefined,
                  }))
                }
                className="h-10 w-full min-w-0 rounded-lg border-0 bg-transparent pl-6 pr-1 text-sm font-semibold text-[#1F3433] outline-none placeholder:text-[13px] placeholder:text-[#9AABA8] focus:ring-2 focus:ring-[#CFA45A]/30 md:text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {(activeDestination || activeTripType) && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#EDF2F2] pt-3">
          {activeDestination && (
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full bg-[#EEF5F4] px-3 text-xs font-bold text-[#0D3B38]">
              <MapPin size={12} aria-hidden="true" />
              {activeDestination.name}
            </span>
          )}
          {activeTripType && (
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full bg-[#FFF7E8] px-3 text-xs font-bold text-[#7A5A20]">
              <Tags size={12} aria-hidden="true" />
              {activeTripType.name}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}

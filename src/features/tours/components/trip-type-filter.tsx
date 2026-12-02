"use client";

import type { TripType } from "@/src/features/tours/types/trip-type";
import { useTranslations } from "next-intl";

interface TripTypeFilterProps {
  tripTypes: TripType[];
  selectedTypeId: number | null;
  onSelectType: (typeId: number | null) => void;
}

export function TripTypeFilter({
  tripTypes,
  selectedTypeId,
  onSelectType,
}: TripTypeFilterProps) {
  const t = useTranslations("Tours");
  const buttonClassName =
    "shrink-0 border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A052] sm:px-5 sm:text-xs";

  return (
    <div className="flex w-full flex-wrap justify-center gap-2 sm:gap-3">
      <button
        type="button"
        onClick={() => onSelectType(null)}
        aria-pressed={selectedTypeId === null}
        className={`${buttonClassName} ${
          selectedTypeId === null
            ? "border-[#003F46] bg-[#003F46] text-white"
            : "border-[#E5D8C4] bg-white text-[#003F46] hover:border-[#C9A052]"
        }`}
      >
        {t("allExperiences")}
      </button>
      {tripTypes.map((type) => (
        <button
          key={type.id}
          type="button"
          onClick={() => onSelectType(type.id)}
          aria-pressed={selectedTypeId === type.id}
          className={`${buttonClassName} ${
            selectedTypeId === type.id
              ? "border-[#003F46] bg-[#003F46] text-white"
              : "border-[#E5D8C4] bg-white text-[#003F46] hover:border-[#C9A052]"
          }`}
        >
          {type.name}
        </button>
      ))}
    </div>
  );
}

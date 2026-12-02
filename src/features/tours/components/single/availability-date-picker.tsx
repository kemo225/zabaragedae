"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAY_NAME_TO_INDEX: Record<string, number> = {
  sunday: 0, dimanche: 0, sonntag: 0, niedziela: 0, "воскресенье": 0, duminica: 0,
  monday: 1, lundi: 1, montag: 1, poniedzialek: 1, "понедельник": 1, luni: 1,
  tuesday: 2, mardi: 2, dienstag: 2, wtorek: 2, "вторник": 2, marti: 2,
  wednesday: 3, mercredi: 3, mittwoch: 3, sroda: 3, "среда": 3, miercuri: 3,
  thursday: 4, jeudi: 4, donnerstag: 4, czwartek: 4, "четверг": 4, joi: 4,
  friday: 5, vendredi: 5, freitag: 5, piatek: 5, "пятница": 5, vineri: 5,
  saturday: 6, samedi: 6, samstag: 6, sobota: 6, "суббота": 6, sambata: 6,
};

function normalizeDayName(day: string) {
  return day
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

interface AvailabilityDatePickerProps {
  availableDays: string[]; // e.g. ["Saturday", "Friday", "Sunday"]
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function AvailabilityDatePicker({
  availableDays,
  selectedDate,
  onDateSelect,
}: AvailabilityDatePickerProps) {
  const locale = useLocale();
  const t = useTranslations("A11y");
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewDate, setViewDate] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });

  const availableDayIndexes = new Set(
    availableDays
      .map((day) => DAY_NAME_TO_INDEX[normalizeDayName(day)])
      .filter((dayIndex) => dayIndex !== undefined),
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0-6
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = viewDate.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });
  const weekStart = locale === "en" ? 0 : 1;
  const weekdayLabels = Array.from({ length: 7 }, (_, index) =>
    new Date(2024, 0, 7 + weekStart + index).toLocaleDateString(locale, {
      weekday: "short",
    }),
  );

  const prevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };
  const nextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  // Disable prev button if current view is current month
  const isPrevDisabled =
    year === today.getFullYear() && month === today.getMonth();

  const cells: (number | null)[] = [
    ...Array((firstDayOfMonth - weekStart + 7) % 7).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // Pad to complete the last row
  while (cells.length % 7 !== 0) cells.push(null);

  const isDisabled = (day: number): boolean => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    if (date < today) return true;
    if (!availableDayIndexes.has(date.getDay())) return true;
    return false;
  };

  const isSelected = (day: number): boolean => {
    if (!selectedDate) return false;
    const date = new Date(year, month, day);
    return isSameDay(date, selectedDate);
  };

  const isToday = (day: number): boolean => {
    const date = new Date(year, month, day);
    return isSameDay(date, today);
  };

  return (
    <div className="w-full select-none">
      {/* Month navigation */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          aria-label={t("previousMonth")}
          onClick={prevMonth}
          disabled={isPrevDisabled}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#003A5A] transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm font-semibold text-[#111827]">{monthLabel}</span>
        <button
          type="button"
          aria-label={t("nextMonth")}
          onClick={nextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#003A5A] transition-colors hover:bg-gray-100"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="mb-2 grid grid-cols-7 text-center">
        {weekdayLabels.map((d) => (
          <span key={d} className="text-xs font-semibold text-[#9CA3AF]">
            {d}
          </span>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((day, idx) => {
          if (!day) {
            return <div key={`empty-${idx}`} />;
          }

          const disabled = isDisabled(day);
          const selected = isSelected(day);
          const todayCell = isToday(day);

          return (
            <button
              key={day}
              type="button"
              disabled={disabled}
              onClick={() => onDateSelect(new Date(year, month, day))}
              className={`mx-auto flex size-7 min-[380px]:size-8 sm:size-9 items-center justify-center rounded-full text-xs sm:text-sm font-medium transition-colors
                ${selected ? "bg-[#003A5A] text-white" : ""}
                ${!selected && todayCell ? "border border-[#003A5A] text-[#003A5A]" : ""}
                ${!selected && !todayCell && !disabled ? "text-[#111827] hover:bg-[#EFF6FF]" : ""}
                ${disabled ? "cursor-not-allowed text-gray-300" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

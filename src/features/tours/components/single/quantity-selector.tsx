import { Minus, Plus } from "lucide-react";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { useTranslations } from "next-intl";

interface QuantitySelectorProps {
  label: string;
  sublabel?: string;
  unitPrice: number;
  currency: string;
  count: number;
  min?: number;
  max?: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function QuantitySelector({
  label,
  sublabel,
  unitPrice,
  currency,
  count,
  min = 0,
  max = 50,
  onIncrement,
  onDecrement,
}: QuantitySelectorProps) {
  const t = useTranslations("Tours");
  const subtotal = count * unitPrice;

  return (
    <div className="flex items-center justify-between rounded-2xl bg-[#F5F9FC] px-3.5 py-3 sm:px-5 sm:py-4">
      {/* Label */}
      <div className="flex min-w-0 flex-col pr-2">
        <span className="truncate text-xs sm:text-sm font-semibold text-[#111827]">{label}</span>
        {sublabel && (
          <span className="truncate text-[11px] sm:text-xs text-[#9CA3AF]">{sublabel}</span>
        )}
      </div>

      {/* Price + Controls */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <span className="min-w-[50px] sm:min-w-[56px] text-right text-xs sm:text-sm font-semibold text-[#111827]">
          {unitPrice === 0
            ? t("contactForPrice")
            : formatPrice(subtotal, currency)}
        </span>

        <button
          type="button"
          onClick={onIncrement}
          disabled={count >= max}
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[#003A5A] text-white shadow transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={15} strokeWidth={2.5} />
        </button>

        <span className="w-4 text-center text-sm sm:text-base font-bold text-[#111827]">
          {count}
        </span>

        <button
          type="button"
          onClick={onDecrement}
          disabled={count <= min}
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[#003A5A] text-white shadow transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus size={15} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

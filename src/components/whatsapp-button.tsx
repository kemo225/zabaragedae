"use client";

import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { usePublicSettingQuery } from "@/src/features/settings/hooks";

const DEFAULT_WHATSAPP = "201093943595";

export function WhatsAppButton() {
  const t = useTranslations("A11y");

  // Call endpoint to get WhatsApp setting key
  const whatsappSetting = usePublicSettingQuery("WhatsApp");

  const rawValue = whatsappSetting.data?.value?.trim();
  const digits = rawValue ? rawValue.replace(/[^\d]/g, "") : "";
  const phone = digits ;
  const href = rawValue && /^https?:\/\//i.test(rawValue)
    ? rawValue
    : `https://wa.me/${phone}`;

  return (
    <aside
      aria-label={t("whatsapp")}
      className="fixed bottom-4 right-4 z-50 flex items-center sm:bottom-6 sm:right-6 print:hidden"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("whatsapp")}
        className="group relative flex size-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] hover:shadow-[0_12px_28px_rgba(37,211,102,0.55)] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 min-[380px]:size-12 sm:size-14"
      >
       
        {/* Soft ripple pulse animation */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30 duration-1000"
        />

        {/* WhatsApp Icon */}
        <WhatsAppIcon className="size-6 text-white transition-transform duration-300 group-hover:rotate-6 sm:size-7" />

        {/* Desktop hover tooltip pill */}
        <span
          role="tooltip"
          className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-[#0D3B38] px-3.5 py-1.5 text-xs font-semibold text-[#E5C78E] shadow-lg transition-opacity duration-200 sm:group-hover:inline-block"
        >
          {t("whatsapp")}
        </span>
      </a>
    </aside>
  );
}

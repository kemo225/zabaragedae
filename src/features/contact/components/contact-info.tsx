"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { usePublicSettingQuery } from "@/src/features/settings/hooks";



// Contact info animations
const infoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const infoCardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ContactInfo() {
  const t = useTranslations("ContactPage.info");
  const phoneSetting = usePublicSettingQuery("Phone");
  const emailSetting = usePublicSettingQuery("Email");
  const phoneValue = phoneSetting.data?.value?.trim() ;
  const emailValue = emailSetting.data?.value?.trim() ;

  const contactItems = [
    {
      id: "contact-location",
      key: "location",
      icon: MapPin,
      value: "",
      href: undefined,
    },
    {
      id: "contact-phone",
      key: "phone",
      icon: Phone,
      value: phoneValue,
      href: `tel:${phoneValue?.replace(/[^\d+]/g, "")}`,
    },
    {
      id: "contact-email",
      key: "email",
      icon: Mail,
      value: emailValue,
      href: `mailto:${emailValue}`,
    },
  ] as const;

  return (
    <motion.div
      variants={infoContainerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-8"
    >
      <div className="grid gap-6 sm:gap-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#E5E7EB]">
        {contactItems.map(({ id, key, icon: Icon, value, href }) => {
          const displayValue = key === "location" ? t("location.value") : value;

          return (
            <motion.div
              key={id}
              id={id}
              variants={infoCardVariants}
              className="flex min-w-0 items-start gap-3 first:md:pl-0 last:md:pr-0 md:px-8"
            >
              {/* Icon circle */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F4F9]">
                <Icon size={18} className="text-[#003A5A]" strokeWidth={2} />
              </div>
              {/* Text */}
              <div className="min-w-0">
                <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#003A5A]">
                  {t(`${key}.label`)}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="mt-1 block break-all text-sm leading-[165%] text-[#6B7280] transition-colors hover:text-[#003A5A]"
                  >
                    {displayValue}
                  </a>
                ) : (
                  <p className="mt-1 break-words text-sm leading-[165%] text-[#6B7280]">
                    {displayValue}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

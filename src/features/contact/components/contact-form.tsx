"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { usePublicSettingQuery } from "@/src/features/settings/hooks";

const DEFAULT_WHATSAPP = "201093943595";

// Form animation
const formVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function ContactForm() {
  const [form, setForm] = useState({ name: "", whatsapp: "", message: "" });
  const t = useTranslations("ContactPage.form");
  const whatsappSetting = usePublicSettingQuery("Whatsapp");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.whatsapp || !form.message) return;
    
    const text = encodeURIComponent(
      `New Contact Inquiry:\n\nName: ${form.name}\nWhatsApp: ${form.whatsapp}\nMessage: ${form.message}`
    );
    const cleanPhone =
      whatsappSetting.data?.value?.trim().replace(/[^0-9]/g, "") ||
      DEFAULT_WHATSAPP;
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, "_blank");
  };

  return (
    <motion.div
      variants={formVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-4 min-[380px]:p-6 shadow-sm md:p-8 lg:p-10"
    >
      {/* Heading */}
      <h2 className="text-xl min-[360px]:text-[22px] font-bold leading-[128%] text-[#003A5A] md:text-[26px] lg:text-[30px]">
        {t("title")}
      </h2>
      <p className="mt-3 max-w-[46ch] text-sm leading-[175%] text-[#6B7280] md:text-base">
        {t("description")}
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5 sm:mt-8">
        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#374151] sm:text-sm"
          >
            {t("fields.name.label")}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder={t("fields.name.placeholder")}
            className="
              w-full rounded-lg border border-[#D1D5DB] bg-[#FBFCFB] px-3.5 py-3 min-[380px]:px-4 min-[380px]:py-3.5
              text-sm text-[#374151] placeholder:text-[#9CA3AF]
              outline-none transition-colors hover:border-[#B9C2BD] focus:border-[#003A5A] focus:bg-white focus:ring-2 focus:ring-[#003A5A]/10
            "
          />
        </div>

        {/* WhatsApp */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-whatsapp"
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#374151] sm:text-sm"
          >
            {t("fields.whatsapp.label")}
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            required
            value={form.whatsapp}
            onChange={handleChange}
            placeholder={t("fields.whatsapp.placeholder")}
            className="
              w-full rounded-lg border border-[#D1D5DB] bg-[#FBFCFB] px-3.5 py-3 min-[380px]:px-4 min-[380px]:py-3.5
              text-sm text-[#374151] placeholder:text-[#9CA3AF]
              outline-none transition-colors hover:border-[#B9C2BD] focus:border-[#003A5A] focus:bg-white focus:ring-2 focus:ring-[#003A5A]/10
            "
          />
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#374151] sm:text-sm"
          >
            {t("fields.message.label")}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            value={form.message}
            onChange={handleChange}
            placeholder={t("fields.message.placeholder")}
            rows={5}
            className="
              w-full resize-none rounded-lg border border-[#D1D5DB] bg-[#FBFCFB] px-3.5 py-3 min-[380px]:px-4 min-[380px]:py-3.5
              text-sm text-[#374151] placeholder:text-[#9CA3AF]
              outline-none transition-colors hover:border-[#B9C2BD] focus:border-[#003A5A] focus:bg-white focus:ring-2 focus:ring-[#003A5A]/10
            "
          />
        </div>

        {/* Submit */}
        <button
          id="contact-submit-btn"
          type="submit"
          className="
            mt-1 w-full rounded-full bg-[#003A5A] py-4
            text-base font-semibold tracking-[0.04em] text-white
            transition-colors hover:bg-[#004d78]
            focus:outline-none focus:ring-2 focus:ring-[#003A5A]/40
          "
        >
          {t("submit")}
        </button>
      </form>
    </motion.div>
  );
}

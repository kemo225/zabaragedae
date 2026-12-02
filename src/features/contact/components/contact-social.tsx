"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";

import {
  FacebookIcon,
  InstagramIcon,
} from "@/src/shared/components/icons";
import { usePublicSettingQuery } from "@/src/features/settings/hooks";

const DEFAULT_FACEBOOK =
  "https://www.facebook.com/people/SunnySide-Tours/61590996990350";
const DEFAULT_INSTAGRAM = "https://www.instagram.com/sunny_side_tours";

function normalizeSocialUrl(value: string | undefined, platform: "Facebook" | "Instagram") {
  if (!value?.trim()) {
    return platform === "Facebook" ? DEFAULT_FACEBOOK : DEFAULT_INSTAGRAM;
  }
  if (/^https?:\/\//i.test(value)) {
    return value;
  }
  const handle = value.trim().replace(/^@/, "").replace(/^\/+|\/+$/g, "");
  return platform === "Facebook"
    ? `https://www.facebook.com/${handle}`
    : `https://www.instagram.com/${handle}`;
}

// Social animations
const socialContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const socialIconVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ContactSocial() {
  const t = useTranslations("ContactPage.social");
  const facebookSetting = usePublicSettingQuery("Facebook");
  const instagramSetting = usePublicSettingQuery("Instagram");
  const facebookUrl = normalizeSocialUrl(
    facebookSetting.data?.value,
    "Facebook",
  );
  const instagramUrl = normalizeSocialUrl(
    instagramSetting.data?.value,
    "Instagram",
  );

  return (
    <div className="mt-7 border-t border-[#EDF0EE] pt-6 sm:mt-8">
      <motion.h2
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="text-[15px] font-bold uppercase leading-[160%] tracking-[0.12em] text-[#003A5A]"
      >
        {t("title")}
      </motion.h2>
      <motion.div
        variants={socialContainerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-4 flex flex-wrap items-center gap-4 text-[#003A5A] sm:gap-6"
      >
        <motion.div variants={socialIconVariants}>
          <Link
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("links.facebook")}
            className="grid size-10 place-items-center border border-[#E5E7EB] transition-colors hover:border-[#003A5A] hover:bg-[#F2F6F4]"
          >
            <FacebookIcon className="size-6" />
          </Link>
        </motion.div>
        <motion.div variants={socialIconVariants}>
          <Link
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("links.instagram")}
            className="grid size-10 place-items-center border border-[#E5E7EB] transition-colors hover:border-[#003A5A] hover:bg-[#F2F6F4]"
          >
            <InstagramIcon className="size-6" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

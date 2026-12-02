"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { navItems } from "@/src/features/layout/constants/navigation";
import { BrandLockup } from "@/src/features/layout/brand-lockup";
import { CartIcon } from "@/src/shared/components/icons";
import { useCartStore } from "@/src/store/use-cart-store";
import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { locales, type AppLocale } from "@/src/i18n/locales";

const LANGUAGE_INFO: Record<
  AppLocale,
  { labelKey: "english" | "french" | "german" | "polish"; flagUrl: string }
> = {
  en: { labelKey: "english", flagUrl: "https://flagcdn.com/gb.svg" },
  fr: { labelKey: "french",  flagUrl: "https://flagcdn.com/fr.svg" },
  de: { labelKey: "german",  flagUrl: "https://flagcdn.com/de.svg" },
  pl: { labelKey: "polish",  flagUrl: "https://flagcdn.com/pl.svg" },
};

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale() as AppLocale;
  const headerT = useTranslations("Header");
  const navT = useTranslations("Navigation");
  const localeT = useTranslations("LocaleSwitcher");
  const a11yT = useTranslations("A11y");
  const cartItemsCount = useCartStore((state) => state.items.length);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  // Fetch real destinations for the dropdown
  const { data: destinations } = useDestinationsQuery(false);

  // Close all menus on route change
  useEffect(() => {
    setIsOpen(false);
    setMobileDestOpen(false);
    setDestDropdownOpen(false);
    setLangDropdownOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Close dropdowns on outside click and Escape key
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDestDropdownOpen(false);
      }
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDestDropdownOpen(false);
        setLangDropdownOpen(false);
        setIsOpen(false);
        setMobileDestOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function getLocalizedHref(href: string) {
    if (href === "/") return `/${locale}`;
    return `/${locale}${href}`;
  }

  function getPathWithoutLocale(path: string) {
    return path.replace(/^\/(en|fr|de|pl)(?=\/|$)/, "") || "/";
  }

  function isActiveHref(href: string) {
    const pathWithoutLocale = getPathWithoutLocale(pathname);
    if (href === "/") return pathWithoutLocale === "/";
    return href.startsWith("/") && pathWithoutLocale.startsWith(href);
  }

  function handleDestinationsClick() {
    setDestDropdownOpen((v) => !v);
  }

  function handleLanguageSelect(nextLocale: AppLocale) {
    if (nextLocale === locale) {
      setLangDropdownOpen(false);
      return;
    }
    const pathWithoutLocale = getPathWithoutLocale(pathname);
    const query = window.location.search;
    router.push(`/${nextLocale}${pathWithoutLocale}${query}`);
    setLangDropdownOpen(false);
  }

  function getLanguageName(targetLocale: AppLocale) {
    return localeT(LANGUAGE_INFO[targetLocale].labelKey);
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0D3B38] shadow-[0_6px_20px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1440px] items-center justify-between gap-1.5 px-2.5 min-[360px]:gap-2 min-[360px]:px-3 min-[380px]:min-h-[80px] min-[380px]:gap-2.5 min-[380px]:px-4 sm:min-h-[88px] sm:px-6 lg:min-h-[100px] lg:px-10">
        <Link
          href={getLocalizedHref("/")}
          className="shrink-0"
          aria-label={headerT("logoHome")}
        >
          <BrandLockup />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 min-[1200px]:flex 2xl:gap-6" aria-label={a11yT("primaryNavigation")}>
          {navItems.map((item) => {
            const isActive = isActiveHref(item.href);

            if (item.hasMenu) {
              // Destinations item with dropdown
              return (
                <div key={item.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={handleDestinationsClick}
                    className={`group relative flex min-h-11 items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors 2xl:text-[11px] ${
                      isActive || destDropdownOpen
                        ? "text-[#E5C78E]"
                        : "text-white/90 hover:text-[#E5C78E]"
                    }`}
                  >
                    <span
                      className={`relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#E5C78E] after:transition-all after:duration-300 ${
                        isActive || destDropdownOpen
                          ? "after:w-full"
                          : "after:w-0 group-hover:after:w-full"
                      }`}
                    >
                      {navT(item.labelKey)}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={2.2}
                      className={`transition-transform duration-200 ${
                        destDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop Dropdown Panel with AnimatePresence */}
                  <AnimatePresence>
                    {destDropdownOpen && destinations && destinations.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full z-[70] mt-2 w-60 overflow-hidden border border-[#CFA45A]/25 bg-[#0D3B38]/98 text-white shadow-xl backdrop-blur-xl"
                      >
                        <div className="p-2">
                          <Link
                            href={getLocalizedHref("/Destinations")}
                            className="flex min-h-10 items-center px-3 text-xs font-semibold transition-colors hover:bg-white/10"
                            onClick={() => setDestDropdownOpen(false)}
                          >
                            {navT("allDestinations")} -&gt;
                          </Link>
                          <div className="my-1 h-px bg-white/10" />
                          {destinations.map((dest) => (
                            <Link
                              key={dest.id}
                              href={getLocalizedHref(
                                `/trips?destinationId=${dest.id}`,
                              )}
                              onClick={() => setDestDropdownOpen(false)}
                              className="flex min-h-9 items-center px-3 text-xs text-white/80 transition-colors hover:bg-white/10 hover:text-[#E5C78E]"
                            >
                              <span>{dest.name.trim()}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={getLocalizedHref(item.href)}
                className={`group relative flex min-h-11 items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors 2xl:text-[11px] ${
                  isActive
                    ? "text-[#E5C78E]"
                    : "text-white/90 hover:text-[#E5C78E]"
                }`}
              >
                <span
                  className={`relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#E5C78E] after:transition-all after:duration-300 ${
                    isActive ? "after:w-full" : "after:w-0 group-hover:after:w-full"
                  }`}
                >
                  {navT(item.labelKey)}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-1.5 sm:gap-3">
          <div className="relative" ref={langDropdownRef}>
            <button
              className="flex h-9 items-center gap-1.5 border border-[#CFA45A]/45 bg-[#0D3B38] px-2 text-[#E5C78E] shadow-[0_4px_14px_rgba(0,0,0,0.16)] transition-colors hover:border-[#CFA45A] hover:bg-[#13504B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E] min-[380px]:h-10 min-[380px]:gap-2 min-[380px]:px-2.5 sm:px-3"
              type="button"
              aria-expanded={langDropdownOpen}
              aria-label={localeT("label")}
              onClick={() => setLangDropdownOpen((prev) => !prev)}
            >
              <img
                src={LANGUAGE_INFO[locale].flagUrl}
                alt={getLanguageName(locale)}
                className="h-[14px] w-5 shrink-0 rounded-[2px] object-cover shadow-sm min-[380px]:h-4 min-[380px]:w-6"
              />
              <span className="hidden sm:inline text-sm font-bold">
                {getLanguageName(locale)}
              </span>
              <ChevronDown
                size={14}
                strokeWidth={2.2}
                className={`text-[#CFA45A] transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-[70] mt-2 w-44 max-w-[calc(100vw-1.5rem)] overflow-hidden border border-[#CFA45A]/35 bg-[#0D3B38]/98 shadow-xl backdrop-blur-xl"
                >
                  <div className="flex flex-col p-2">
                    {locales.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => handleLanguageSelect(l)}
                        className={`flex min-h-10 items-center gap-3 px-3 text-xs transition-colors hover:bg-white/10 ${
                          locale === l
                            ? "font-semibold text-[#E5C78E]"
                            : "text-white/80 hover:text-[#E5C78E]"
                        }`}
                      >
                        <img
                          src={LANGUAGE_INFO[l].flagUrl}
                          alt={getLanguageName(l)}
                          className="w-6 h-4 shrink-0 rounded-[2px] shadow-sm object-cover"
                        />
                        <span className="font-medium">{getLanguageName(l)}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link
            href={getLocalizedHref("/cart")}
            className="relative grid size-9 place-items-center border border-[#CFA45A]/45 bg-[#0D3B38] text-[#E5C78E] shadow-[0_4px_14px_rgba(0,0,0,0.16)] transition-colors hover:border-[#CFA45A] hover:bg-[#13504B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E] min-[380px]:size-10"
            aria-label={headerT("openCart")}
          >
            <CartIcon className="size-6 sm:size-7" />
            <AnimatePresence>
              {cartItemsCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-2 -top-2 grid size-5 place-items-center bg-[#CFA45A] text-[10px] font-bold text-[#102A43]"
                >
                  {cartItemsCount}
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
          <button
            className="grid size-9 place-items-center border border-[#CFA45A]/45 bg-[#0D3B38] text-[#E5C78E] shadow-[0_4px_14px_rgba(0,0,0,0.16)] transition-colors hover:border-[#CFA45A] hover:bg-[#13504B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E] min-[380px]:size-10 min-[1200px]:hidden"
            type="button"
            aria-label={isOpen ? headerT("closeMenu") : headerT("openMenu")}
            aria-controls="mobile-navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                {isOpen ? <X size={25} /> : <Menu size={25} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Backdrop & Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[var(--site-header-height)] z-40 bg-black/60 backdrop-blur-xs min-[1200px]:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="relative z-50 max-h-[calc(100svh-var(--site-header-height))] overflow-y-auto border-t border-white/10 bg-[#0D3B38] shadow-2xl min-[1200px]:hidden"
              aria-label={a11yT("mobileNavigation")}
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 pb-8 pt-3 sm:px-6"
              >
              {navItems.map((item) => {
                const isActive = isActiveHref(item.href);

                if (item.hasMenu) {
                  return (
                    <motion.div variants={itemVariants} key={item.label} className="border-b border-white/5 pb-1">
                      <button
                        type="button"
                        onClick={() => setMobileDestOpen((v) => !v)}
                        className={`flex min-h-[48px] w-full items-center justify-between text-base font-semibold uppercase tracking-[0.12em] transition-colors ${
                          isActive
                            ? "text-[#E5C78E]"
                            : "text-white/85 hover:text-[#E5C78E]"
                        }`}
                      >
                        <span>{navT(item.labelKey)}</span>
                        <ChevronDown
                          size={18}
                          className={`text-[#CFA45A] transition-transform duration-200 ${
                            mobileDestOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileDestOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="flex flex-col gap-1 overflow-hidden border-l-2 border-[#CFA45A]/35 pl-4 py-2 my-1"
                          >
                            <Link
                              href={getLocalizedHref("/Destinations")}
                              onClick={() => setIsOpen(false)}
                              className="flex min-h-[40px] items-center text-sm font-bold text-[#E5C78E] transition-colors hover:text-white"
                            >
                              {navT("allDestinations")} &rarr;
                            </Link>
                            {destinations?.map((dest) => (
                              <Link
                                key={dest.id}
                                href={getLocalizedHref(
                                  `/trips?destinationId=${dest.id}`,
                                )}
                                onClick={() => setIsOpen(false)}
                                className="flex min-h-[38px] items-center text-sm text-white/80 transition-colors hover:text-[#E5C78E]"
                              >
                                {dest.name.trim()}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div variants={itemVariants} key={item.label} className="border-b border-white/5 last:border-b-0 pb-1">
                    <Link
                      href={getLocalizedHref(item.href)}
                      onClick={() => setIsOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between text-base font-semibold uppercase tracking-[0.12em] transition-colors ${
                        isActive
                          ? "text-[#E5C78E]"
                          : "text-white/85 hover:text-[#E5C78E]"
                      }`}
                    >
                      <span>{navT(item.labelKey)}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

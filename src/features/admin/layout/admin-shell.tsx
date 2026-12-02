"use client";

import {
  CalendarCheck,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPinned,
  CircleHelp,
  ImageIcon,
  Images,
  Menu,
  Newspaper,
  MessageSquareText,
  Tags,
  Route,
  Settings,
  Ticket,
  X,
  Users,
} from "lucide-react";
import Link from "next/link";
import { notFound, usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { BrandLockup } from "@/src/features/layout/brand-lockup";
import { ensureAdminSession } from "@/src/features/admin/auth/api";
import { getUserFromSession } from "@/src/features/admin/auth/storage";
import { useLogoutMutation } from "@/src/features/admin/auth/hooks";
import type { AuthSession } from "@/src/features/admin/auth/types";
import { locales, type AppLocale } from "@/src/i18n/locales";

const authRoutes = new Set([
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
]);

const navItems = [
  {
    href: "/admin/dashboard",
    labelKey: "dashboard",
    icon: LayoutDashboard,
  },
    {
    href: "/admin/hero-image",
    labelKey: "heroImage",
    icon: ImageIcon,
  },
  {
    href: "/admin/destinations",
    labelKey: "destinations",
    icon: MapPinned,
  },
  {
    href: "/admin/faq",
    labelKey: "faq",
    icon: CircleHelp,
  },
  {
    href: "/admin/trip-types",
    labelKey: "tripTypes",
    icon: Tags,
  },
  {
    href: "/admin/trips",
    labelKey: "trips",
    icon: Route,
  },
  {
    href: "/admin/promo-codes",
    labelKey: "promoCodes",
    icon: Ticket,
  },
  {
    href: "/admin/bookings",
    labelKey: "bookings",
    icon: CalendarCheck,
  },
  {
    href: "/admin/reviews",
    labelKey: "reviews",
    icon: MessageSquareText,
  },
  {
    href: "/admin/blogs",
    labelKey: "blogs",
    icon: Newspaper,
  },
  {
    href: "/admin/gallery",
    labelKey: "gallery",
    icon: Images,
  },
  {
    href: "/admin/settings",
    labelKey: "settings",
    icon: Settings,
  },

  {
    href: "/admin/users",
    labelKey: "admins",
    icon: Users,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale() as AppLocale;
  const shellT = useTranslations("Admin.shell");
  const navigationT = useTranslations("Admin.nav");
  const logoutMutation = useLogoutMutation();
  const [sessionState, setSessionState] = useState<{
    pathname: string;
    session: AuthSession | null;
  } | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isAuthRoute = useMemo(() => authRoutes.has(pathname), [pathname]);
  const isCheckingCurrentRoute = sessionState?.pathname !== pathname;
  const session = isCheckingCurrentRoute
    ? undefined
    : sessionState?.session;

  useEffect(() => {
    let isMounted = true;

    if (isAuthRoute) {
      ensureAdminSession().then((activeSession) => {
        if (!isMounted) {
          return;
        }

        if (activeSession) {
          setSessionState({ pathname, session: activeSession });
          router.replace("/admin/dashboard");
        } else {
          setSessionState({ pathname, session: null });
        }
      });

      return;
    }

    ensureAdminSession().then((activeSession) => {
      if (!isMounted) {
        return;
      }

      if (!activeSession) {
        setSessionState({ pathname, session: null });
        return;
      }

      setSessionState({ pathname, session: activeSession });
    });

    return () => {
      isMounted = false;
    };
  }, [isAuthRoute, pathname, router]);

  function handleLogout() {
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        router.replace("/admin/login");
      },
    });
  }

  function handleLocaleChange(nextLocale: AppLocale) {
    if (nextLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  if (isAuthRoute) {
    if (session === null) {
      return (
        <main className="relative min-h-screen flex-1">
          <div className="absolute right-4 top-4 z-20 sm:right-8 sm:top-6">
            <AdminLanguageSelect
              locale={locale}
              onChange={handleLocaleChange}
              label={shellT("languageLabel")}
            />
          </div>
          {children}
        </main>
      );
    }

    return <AdminSessionLoader label={shellT("checkingSession")} />;
  }

  if (session === undefined) {
    return <AdminSessionLoader label={shellT("checkingSession")} />;
  }

  if (session === null) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-1 bg-[var(--palette-soft-alabaster)]">
      <aside className="hidden w-[280px] shrink-0 border-r border-[#CFA45A]/20 bg-[#0D3B38] px-5 py-6 text-white lg:flex lg:flex-col">
        <AdminSidebar
          isLoggingOut={logoutMutation.isPending}
          onNavigate={() => setIsMobileOpen(false)}
          onLogout={handleLogout}
          pathname={pathname}
          role={session?.role}
          userName={getUserFromSession(session).name}
          userEmail={getUserFromSession(session).email}
        />
      </aside>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label={shellT("closeMenu")}
            className="absolute inset-0 bg-black/35"
            onClick={() => setIsMobileOpen(false)}
            type="button"
          />
          <aside className="relative flex h-full w-[min(86vw,320px)] flex-col bg-[#0D3B38] px-5 py-6 text-white shadow-2xl">
            <AdminSidebar
              isLoggingOut={logoutMutation.isPending}
              onNavigate={() => setIsMobileOpen(false)}
              onLogout={handleLogout}
              pathname={pathname}
              role={session?.role}
              userName={getUserFromSession(session).name}
              userEmail={getUserFromSession(session).email}
            />
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#CFA45A]/25 bg-[#0D3B38] px-4 text-white shadow-[0_6px_20px_rgba(0,0,0,0.12)] sm:px-6">
          <Link className="lg:hidden" href="/admin/dashboard" aria-label={navigationT("dashboard")}>
            <BrandLockup />
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <AdminLanguageSelect
              locale={locale}
              onChange={handleLocaleChange}
              label={shellT("languageLabel")}
            />
            <button
              aria-label={isMobileOpen ? shellT("closeMenu") : shellT("openMenu")}
              className="grid size-10 place-items-center border border-[#CFA45A]/45 text-[#E5C78E] transition-colors hover:bg-[#13504B] lg:hidden"
              onClick={() => setIsMobileOpen((current) => !current)}
              type="button"
            >
              {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>

        <main className="page-typography mx-auto w-full max-w-[1600px] flex-1 px-4 py-7 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

function AdminSessionLoader({ label }: { label: string }) {
  return (
    <main className="grid min-h-screen flex-1 place-items-center bg-[var(--palette-soft-alabaster)] text-[var(--palette-deep-emerald-teal)]">
      <div className="flex items-center gap-3 text-base font-semibold">
        <Loader2 className="animate-spin text-[var(--palette-warm-sahara-gold)]" size={22} />
        <span>{label}</span>
      </div>
    </main>
  );
}

function AdminSidebar({
  isLoggingOut,
  onNavigate,
  onLogout,
  pathname,
  role,
  userName,
  userEmail,
}: {
  isLoggingOut: boolean;
  onNavigate: () => void;
  onLogout: () => void;
  pathname: string;
  role?: string;
  userName?: string | undefined;
  userEmail?: string | undefined;
}) {
  const shellT = useTranslations("Admin.shell");
  const navigationT = useTranslations("Admin.nav");
  return (
    <>
      <div className="border-b border-white/10 pb-6">
        <Link href="/admin/dashboard" aria-label={navigationT("dashboard")}>
          <BrandLockup />
        </Link>
        <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C78E]">{shellT("panel")}</p>
        <p className="mt-2 truncate text-sm text-white/75">
          {userName ?? userEmail ?? role ?? "Admin"}
        </p>
      </div>

      <nav className="mt-6 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto" aria-label={shellT("panel")}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-md border px-3 text-sm font-semibold transition ${
                isActive
                  ? "border-[#CFA45A]/55 bg-[#CFA45A] text-[#0D3B38] shadow-[0_5px_16px_rgba(0,0,0,0.14)]"
                  : "border-transparent text-white/75 hover:border-white/10 hover:bg-white/5 hover:text-[#E5C78E]"
              }`}
              href={item.href}
              key={item.href}
              onClick={onNavigate}
            >
              <Icon size={19} />
              <span>{navigationT(item.labelKey)}</span>
            </Link>
          );
        })}
      </nav>

      <button
        className="mt-6 flex h-11 items-center justify-center gap-2 rounded-md border border-white/20 px-3 text-sm font-bold text-white/85 transition hover:border-[#CFA45A] hover:bg-white/5 hover:text-[#E5C78E] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isLoggingOut}
        onClick={onLogout}
        type="button"
      >
        {isLoggingOut ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <LogOut size={18} />
        )}
        <span>{isLoggingOut ? shellT("loggingOut") : shellT("logout")}</span>
      </button>
    </>
  );
}

function AdminLanguageSelect({
  locale,
  onChange,
  label,
}: {
  locale: AppLocale;
  onChange: (locale: AppLocale) => void;
  label: string;
}) {
  const languageT = useTranslations("LocaleSwitcher");
  const languageLabels: Record<AppLocale, "english" | "french" | "german" | "polish"> = {
    en: "english",
    fr: "french",
    de: "german",
    pl: "polish",
  };

  return (
    <label className="flex items-center">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        className="h-10 rounded-sm border border-[#CFA45A]/45 bg-[#0D3B38] px-2 text-xs font-semibold text-[#E5C78E] outline-none focus-visible:ring-2 focus-visible:ring-[#E5C78E] sm:px-3 sm:text-sm"
        onChange={(event) => onChange(event.target.value as AppLocale)}
        value={locale}
      >
        {locales.map((availableLocale) => (
          <option className="bg-white text-[#0D3B38]" key={availableLocale} value={availableLocale}>
            {languageT(languageLabels[availableLocale])}
          </option>
        ))}
      </select>
    </label>
  );
}

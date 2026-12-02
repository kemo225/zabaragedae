import { AdminShell } from "@/src/features/admin/layout/admin-shell";
import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { defaultLocale, isAppLocale } from "@/src/i18n/locales";

export const metadata = {
  title: "Admin | Hurghada Tourism",
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const savedLocale = (await cookies()).get("NEXT_LOCALE")?.value;
  const locale = savedLocale && isAppLocale(savedLocale) ? savedLocale : defaultLocale;
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AdminShell>{children}</AdminShell>
    </NextIntlClientProvider>
  );
}

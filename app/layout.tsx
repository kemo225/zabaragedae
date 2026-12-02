import type { Metadata } from "next";
import { Montez, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { cookies, headers } from "next/headers";
import "./globals.css";

import { Providers } from "./providers";
import { ScrollToTop } from "@/src/components/scroll-to-top";
import { defaultLocale, getLocaleDirection, isAppLocale } from "@/src/i18n/locales";
import { siteOrigin } from "@/src/i18n/metadata";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montez = Montez({
  variable: "--font-montez",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Hurghada Zabargad Tours",
  description:
    "Luxury Red Sea excursions, island escapes, and desert experiences from Hurghada, Egypt.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const cookieStore = await cookies();
  const requestedLocale =
    requestHeaders.get("x-next-intl-locale") ??
    cookieStore.get("NEXT_LOCALE")?.value ??
    defaultLocale;
  const locale = isAppLocale(requestedLocale) ? requestedLocale : defaultLocale;

  return (
    <html
      lang={locale}
      dir={getLocaleDirection(locale)}
      className={`${plusJakarta.variable} ${playfair.variable} ${montez.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ScrollToTop />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

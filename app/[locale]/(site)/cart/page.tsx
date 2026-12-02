import CartClientPage from "./cart-client-page";
import { getPageMetadata } from "@/src/i18n/metadata";
import { isAppLocale } from "@/src/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isAppLocale(locale) ? getPageMetadata(locale, "cart", "/cart") : {};
}

export default function Page() {
  return <CartClientPage />;
}

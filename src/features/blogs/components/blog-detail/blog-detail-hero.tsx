import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

interface BlogDetailHeroProps {
  title: string;
  imageUrl?: string;
}

export function BlogDetailHero({ title, imageUrl }: BlogDetailHeroProps) {
  const locale = useLocale();
  const t = useTranslations("SiteExtras.BlogDetail");
  const a11yT = useTranslations("A11y");

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[240px] w-full overflow-hidden sm:h-[310px] lg:h-[390px]">
        <Image
          src={imageUrl || "/Blogs/heroSingleBlog.jpg"}
          alt={title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B38]/90 via-[#0D3B38]/45 to-[#0D3B38]/20" />

        <div className="absolute inset-0 mx-auto flex w-full max-w-[1280px] flex-col justify-end px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10 lg:pb-14">
          <h1 className="max-w-[1000px] text-left text-2xl font-bold leading-[1.2] text-white drop-shadow-md sm:text-3xl lg:text-5xl">
            {title}
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-white py-4">
        <nav
          aria-label={a11yT("breadcrumb")}
          className="mx-auto flex w-full max-w-[1280px] items-center justify-center px-5 text-[14px] leading-[160%] text-[#6d7280] sm:px-8 lg:px-0 lg:text-base"
        >
          <Link href={`/${locale}`} className="transition-colors hover:text-[var(--color-ocean)]">
            {t("home")}
          </Link>
          <span className="mx-2"> &gt; </span>
          <Link href={`/${locale}/blogs`} className="transition-colors hover:text-[var(--color-ocean)]">
            {t("blogs")}
          </Link>
          <span className="mx-2"> &gt; </span>
          <span className="line-clamp-1 font-medium text-[var(--color-ocean)]">{t("blogDetails")}</span>
        </nav>
      </div>
    </>
  );
}

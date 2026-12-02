import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  const locale = useLocale();
  const t = useTranslations("SiteExtras.BlogDetail");
  const imageUrl = blog.images?.[0]?.imageUrl ?? blog.imageUrl;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-sm ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-lg hover:ring-[var(--color-ocean)]/30">
      <div className="relative aspect-[398/304] w-full shrink-0 overflow-hidden bg-gray-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-400">
            {t("noImage")}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
        <h2 className="mb-6 line-clamp-2 text-[19px] font-bold leading-[140%] text-[var(--color-deep-ocean)] transition-colors group-hover:text-[var(--color-seaweed-green)] sm:text-[21px]">
          {blog.title}
        </h2>

        <div className="mt-auto flex justify-center">
          <Link
            href={`/${locale}/blogs/${generateSlug(blog.id, blog.title)}`}
            className="inline-flex w-full items-center justify-center rounded-full border border-[var(--color-ocean)] px-8 py-2.5 text-sm font-semibold text-[var(--color-deep-ocean)] transition-colors hover:bg-[var(--color-ocean)] hover:text-white sm:px-10 sm:text-[15px]"
          >
            {t("readMore")}
          </Link>
        </div>
      </div>
    </article>
  );
}

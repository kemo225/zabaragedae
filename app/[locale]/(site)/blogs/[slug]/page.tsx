import { BlogDetailPage } from "@/src/features/blogs/components/blog-detail-page";
import { extractIdFromSlug } from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";
import { getApiUrl, getImageUrl, getLanguageHeaders } from "@/src/shared/config/api";
import { getTranslations } from "next-intl/server";
import { isAppLocale } from "@/src/i18n/locales";
import { getPageMetadata } from "@/src/i18n/metadata";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  try {
    const { slug, locale } = await params;
    if (!isAppLocale(locale)) return {};
    const fallback = await getPageMetadata(locale, "blogDetails", `/blogs/${slug}`);
    const id = extractIdFromSlug(slug);
    if (!id) return fallback;

    const response = await fetch(getApiUrl(`/api/Blogs/${id}`), {
      headers: getLanguageHeaders(locale),
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error("Failed to load blog metadata");

    const payload = (await response.json()) as { success: boolean; data: Blog };
    if (!payload.success || !payload.data) throw new Error("Invalid blog metadata response");

    const blog = payload.data;
    const seo = await getTranslations({ locale, namespace: "SEO" });
    const title = `${blog.title} | ${seo("siteName")}`;
    const description = blog.content.replace(/<[^>]+>/g, "").trim().slice(0, 157) + "...";
    return {
      ...fallback,
      title,
      description,
      openGraph: {
        ...fallback.openGraph,
        title,
        description,
        images: blog.imageUrl ? [getImageUrl(blog.imageUrl)] : undefined,
      },
      twitter: { ...fallback.twitter, title, description },
    };
  } catch {
    const { locale, slug } = await params;
    return isAppLocale(locale)
      ? getPageMetadata(locale, "blogDetails", `/blogs/${slug}`)
      : {};
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogDetailPage slug={slug} />;
}

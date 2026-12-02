"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { BlogCard } from "./blog-card";

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

function BlogCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[20px] bg-white shadow-sm ring-1 ring-black/5">
      <div className="aspect-[398/304] w-full animate-pulse bg-gray-200" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 h-6 w-3/4 animate-pulse rounded bg-gray-200" />
        <div className="mb-6 h-6 w-1/2 animate-pulse rounded bg-gray-200" />
        <div className="mt-auto flex justify-center">
          <div className="h-10 w-32 animate-pulse rounded-full bg-gray-200 sm:w-40" />
        </div>
      </div>
    </div>
  );
}

export function BlogsGrid() {
  const [pageSize, setPageSize] = useState(50);
  const { data: blogs, isLoading, error } = useGetBlogsQuery({ pageSize });
  const t = useTranslations("BlogsPage.grid");

  return (
    <div className="mb-4 lg:mb-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:gap-8">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)
          : blogs?.map((blog) => (
              <motion.div
                key={blog.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
      </div>

      {!isLoading && (error || !blogs || blogs.length === 0) && (
        <div className="border border-dashed border-[#DDE3DF] bg-white py-16 text-center text-base text-[#6B7280] sm:py-20">
          {t("empty")}
        </div>
      )}

      {/* Static 'See More' button matching design */}
      {!isLoading && blogs?.length === pageSize && blogs.length > 0 && (
        <div className="mt-10 flex justify-center sm:mt-12">
          <button
            type="button"
            onClick={() => setPageSize((currentSize) => currentSize + 50)}
            disabled={isLoading}
            className="w-full max-w-[380px] rounded-full border-2 border-[var(--color-deep-ocean)] px-8 py-3.5 text-base font-semibold tracking-[0.04em] text-[var(--color-deep-ocean)] transition-colors hover:bg-[var(--color-deep-ocean)] hover:text-white"
          >
            {t("seeMore")}
          </button>
        </div>
      )}
    </div>
  );
}

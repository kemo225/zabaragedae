"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { HomeBlogCard } from "./home-blog-card";

// Animation Variants
const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const planeVariants: Variants = {
  hidden: { opacity: 0, x: -100, y: 20 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

const cardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function BlogsSection() {
  const { data: blogs, isLoading, error } = useGetBlogsQuery({
    pageSize: 3,
    pageNumber: 1,
  });
  const locale = useLocale();
  const t = useTranslations("Blogs");
  const displayedBlogs = blogs?.slice(0, 3);

  return (
  <></>
  );
}

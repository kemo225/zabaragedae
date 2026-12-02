"use client";

import { Check, ImageOff, Loader2, Upload } from "lucide-react";
import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";

import { getHeroImageUrl } from "@/src/features/hero/api";
import {
  useAdminHeroImageQuery,
  useUploadHeroImageMutation,
} from "./hooks";

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminHeroPage() {
  const heroQuery = useAdminHeroImageQuery();
  const uploadMutation = useUploadHeroImageMutation();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [message, setMessage] = useState("");

  const hero = heroQuery.data?.data;
  const currentUrl = previewUrl || (hero?.imageUrl ? getHeroImageUrl(hero.imageUrl) : "");
  const error = useMemo(
    () =>
      heroQuery.error
        ? getErrorText(heroQuery.error, "Unable to load hero image.")
        : getErrorText(uploadMutation.error, ""),
    [heroQuery.error, uploadMutation.error],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return;
    setMessage("");
    uploadMutation.mutate(
      { file, replace: Boolean(hero?.id) },
      {
        onSuccess: () => {
          setFile(null);
          setPreviewUrl("");
          setMessage("Hero image updated successfully.");
        },
      },
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
          Homepage manager
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
          Hero image
        </h1>
        <p className="mt-3 max-w-[720px] text-base leading-[1.7] text-[var(--color-muted)]">
          Upload or replace the full-width image used on the homepage hero.
        </p>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          <Check size={17} />
          {message}
        </p>
      ) : null}

      <section className="grid gap-4 rounded-lg border border-black/5 bg-white p-3 shadow-[0_12px_30px_rgba(0,69,96,0.08)] sm:p-5 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative aspect-[16/9] w-full min-h-0 overflow-hidden rounded-xl bg-[#eef4f8]">
          {currentUrl ? (
            <Image
              src={currentUrl}
              alt="Homepage hero"
              fill
              priority
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="grid size-full place-items-center text-[var(--color-muted)]">
              {heroQuery.isLoading ? (
                <Loader2 className="animate-spin" size={28} />
              ) : (
                <ImageOff size={32} />
              )}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex min-w-0 flex-col justify-between gap-4 sm:gap-5">
          <div>
            <p className="text-sm font-bold text-[var(--color-deep-ocean)]">
              {hero?.id ? "Replace hero image" : "Upload hero image"}
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
              Recommended: a high-resolution 16:9 image.
            </p>
            <input
              accept="image/*"
              type="file"
              className="mt-4 block w-full rounded-lg border border-black/10 px-3 py-2 text-sm text-[var(--color-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--color-ocean)] file:px-3 file:py-2 file:text-sm file:font-bold file:text-white"
              onChange={(event) => {
                const selected = event.target.files?.[0] ?? null;
                setFile(selected);
                setPreviewUrl(selected ? URL.createObjectURL(selected) : "");
              }}
            />
          </div>
          <button
            type="submit"
            disabled={!file || uploadMutation.isPending}
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploadMutation.isPending ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Upload size={18} />
            )}
            {hero?.id ? "Replace image" : "Upload image"}
          </button>
        </form>
      </section>
    </div>
  );
}

"use client";

import { Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { useForgotPasswordMutation } from "@/src/features/admin/auth/hooks";

import { AuthCard } from "./auth-card";
import { FormField } from "./form-field";

export function ForgotPasswordPage() {
  const t = useTranslations("Admin.auth.forgot");
  const router = useRouter();
  const forgotMutation = useForgotPasswordMutation();
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");

  const serverError = useMemo(() => {
    if (!forgotMutation.error) {
      return "";
    }

    return forgotMutation.error instanceof Error
      ? forgotMutation.error.message
      : t("unable");
  }, [forgotMutation.error]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");

    if (!email.trim()) {
      setFieldError(t("required"));
      return;
    }

    forgotMutation.mutate(
      { email: email.trim() },
      {
        onSuccess: () => {
          router.push("/admin/reset-password");
        },
      },
    );
  }

  return (
    <AuthCard
      eyebrow={t("eyebrow")}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <FormField
          autoComplete="email"
          error={fieldError}
          label={t("email")}
          name="email"
          onChange={setEmail}
          placeholder={t("placeholder")}
          type="email"
          value={email}
        />

        {forgotMutation.data?.message ? (
          <p className="rounded-md border border-[#145E52]/20 bg-[#E5EFEB] px-4 py-3 text-sm text-[#145E52]">
            {forgotMutation.data.message}
          </p>
        ) : null}

        {serverError ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {serverError}
          </p>
        ) : null}

        <button
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-sm bg-[#CFA45A] px-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0D3B38] transition-colors hover:bg-[#B88E46] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={forgotMutation.isPending}
          type="submit"
        >
          {forgotMutation.isPending ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Mail size={20} />
          )}
          <span>{forgotMutation.isPending ? t("submitting") : t("submit")}</span>
        </button>

        <Link
          className="block text-center text-sm font-semibold text-[#0D3B38] underline decoration-[#CFA45A]/70 underline-offset-4 transition hover:text-[#A77D36]"
          href="/admin/login"
        >
          {t("back")}
        </Link>
      </form>
    </AuthCard>
  );
}

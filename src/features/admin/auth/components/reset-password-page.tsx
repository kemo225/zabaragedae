"use client";

import { CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { useResetPasswordMutation } from "@/src/features/admin/auth/hooks";

import { AuthCard } from "./auth-card";
import { FormField } from "./form-field";

export function ResetPasswordPage({ initialToken }: { initialToken: string }) {
  const t = useTranslations("Admin.auth.reset");
  const resetMutation = useResetPasswordMutation();
  const [token, setToken] = useState(initialToken);
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldError, setFieldError] = useState("");

  const serverError = useMemo(() => {
    if (!resetMutation.error) {
      return "";
    }

    return resetMutation.error instanceof Error
      ? resetMutation.error.message
      : t("unable");
  }, [resetMutation.error]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");

    if (!token.trim() || !newPassword) {
      setFieldError(t("required"));
      return;
    }

    resetMutation.mutate({
      token: token.trim(),
      newPassword,
    });
  }

  return (
    <AuthCard
      eyebrow={t("eyebrow")}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <FormField
          autoComplete="one-time-code"
          error={fieldError}
          label={t("token")}
          name="token"
          onChange={setToken}
          placeholder={t("tokenPlaceholder")}
          value={token}
        />

        <div className="relative">
          <FormField
            autoComplete="new-password"
            label={t("password")}
            name="newPassword"
            onChange={setNewPassword}
            placeholder={t("passwordPlaceholder")}
            type={showPassword ? "text" : "password"}
            value={newPassword}
          />
          <button
            aria-label={showPassword ? t("hidePassword") : t("showPassword")}
            className="absolute bottom-0 right-1 grid size-12 place-items-center text-[#525B5A] transition hover:text-[#0D3B38]"
            onClick={() => setShowPassword((current) => !current)}
            type="button"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {resetMutation.data?.message ? (
          <p className="flex items-start gap-2 rounded-md border border-[#145E52]/20 bg-[#E5EFEB] px-4 py-3 text-sm text-[#145E52]">
            <CheckCircle2 className="mt-0.5 shrink-0" size={17} />
            <span>{resetMutation.data.message}</span>
          </p>
        ) : null}

        {serverError ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {serverError}
          </p>
        ) : null}

        <button
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-sm bg-[#CFA45A] px-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#0D3B38] transition-colors hover:bg-[#B88E46] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={resetMutation.isPending}
          type="submit"
        >
          {resetMutation.isPending ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <CheckCircle2 size={20} />
          )}
          <span>{resetMutation.isPending ? t("submitting") : t("submit")}</span>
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

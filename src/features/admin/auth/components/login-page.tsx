"use client";

import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { useLoginMutation } from "@/src/features/admin/auth/hooks";

import { AuthCard } from "./auth-card";
import { FormField } from "./form-field";

export function LoginPage() {
  const t = useTranslations("Admin.auth.login");
  const router = useRouter();
  const loginMutation = useLoginMutation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldError, setFieldError] = useState("");

  const serverError = useMemo(() => {
    if (!loginMutation.error) {
      return "";
    }

    return loginMutation.error instanceof Error
      ? loginMutation.error.message
      : t("unable");
  }, [loginMutation.error]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");

    if (!email.trim() || !password) {
      setFieldError(t("required"));
      return;
    }

    loginMutation.mutate(
      {
        email: email.trim(),
        password,
      },
      {
        onSuccess: () => {
          router.replace("/admin/dashboard");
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
          placeholder={t("emailPlaceholder")}
          type="email"
          value={email}
        />

        <div>
          <div className="relative">
            <FormField
              autoComplete="current-password"
              label={t("password")}
              name="password"
              onChange={setPassword}
              placeholder={t("passwordPlaceholder")}
              type={showPassword ? "text" : "password"}
              value={password}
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
          <div className="mt-3 flex justify-end">
            <Link
              className="text-sm font-semibold text-[#0D3B38] underline decoration-[#CFA45A]/70 underline-offset-4 transition hover:text-[#A77D36]"
              href="/admin/forgot-password"
            >
              {t("forgotPassword")}
            </Link>
          </div>
        </div>

        {serverError ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {serverError}
          </p>
        ) : null}

        <button
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-sm bg-[#CFA45A] px-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#0D3B38] transition-colors hover:bg-[#B88E46] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={loginMutation.isPending}
          type="submit"
        >
          {loginMutation.isPending ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <LogIn size={20} />
          )}
          <span>{loginMutation.isPending ? t("submitting") : t("submit")}</span>
        </button>
      </form>
    </AuthCard>
  );
}

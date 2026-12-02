"use client";

import { Check, ChevronLeft, ChevronRight, Loader2, Pencil, Trash2, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import {
  useDeleteSettingMutation,
  useSettingsQuery,
  useUpdateSettingMutation,
} from "./hooks";
import type { Setting } from "./types";

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminSettingsPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<Setting | null>(null);
  const [toDelete, setToDelete] = useState<Setting | null>(null);

  const settingsQuery = useSettingsQuery(pageNumber, pageSize);
  const updateMutation = useUpdateSettingMutation();
  const deleteMutation = useDeleteSettingMutation();
  const settings = settingsQuery.data?.data ?? [];

  const queryError = useMemo(
    () => settingsQuery.error
      ? getErrorText(settingsQuery.error, "Unable to load settings.")
      : "",
    [settingsQuery.error],
  );

  function handleDelete() {
    if (!toDelete) return;
    deleteMutation.mutate(toDelete.id, {
      onSuccess: () => setToDelete(null),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
          Configuration
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
          Settings
        </h1>
        <p className="mt-3 max-w-[720px] text-base leading-[1.7] text-[var(--color-muted)]">
          View, update, and remove existing website settings.
        </p>
      </div>

      <section className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex flex-col gap-3 border-b border-black/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-bold text-[var(--color-deep-ocean)]">Setting list</p>
          <select
            value={pageSize}
            onChange={(event) => {
              setPageNumber(1);
              setPageSize(Number(event.target.value));
            }}
            className="h-10 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)]"
          >
            {[10, 20, 50].map((size) => (
              <option key={size} value={size}>{size} per page</option>
            ))}
          </select>
        </div>

        {queryError ? (
          <p className="m-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {queryError}
          </p>
        ) : null}

        {settingsQuery.isLoading ? (
          <div className="grid min-h-[320px] place-items-center">
            <span className="flex items-center gap-2 text-sm font-semibold text-[var(--color-deep-ocean)]">
              <Loader2 className="animate-spin" size={20} />
              Loading settings
            </span>
          </div>
        ) : null}

        {!settingsQuery.isLoading && !queryError && settings.length === 0 ? (
          <div className="grid min-h-[320px] place-items-center px-4 text-center">
            <p className="text-sm text-[var(--color-muted)]">No settings found.</p>
          </div>
        ) : null}

        {!settingsQuery.isLoading && settings.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead className="bg-[var(--palette-soft-alabaster)] text-xs uppercase tracking-[0.08em] text-[var(--color-muted)]">
                  <tr>
                    <th className="px-4 py-3">Key</th>
                    <th className="px-4 py-3">Value</th>
                    <th className="w-32 px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {settings.map((setting) => (
                    <tr key={setting.id} className="border-t border-black/5">
                      <td className="px-4 py-4 text-sm font-bold text-[var(--color-deep-ocean)]">
                        {setting.key}
                      </td>
                      <td className="max-w-[520px] px-4 py-4 text-sm text-[var(--color-muted)]">
                        <span className="line-clamp-2 break-all">{setting.value}</span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            aria-label={`Edit ${setting.key}`}
                            onClick={() => setEditing(setting)}
                            className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] hover:border-[var(--color-ocean)]"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${setting.key}`}
                            onClick={() => setToDelete(setting)}
                            className="grid size-9 place-items-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-black/5 px-4 py-3">
              <button
                type="button"
                disabled={pageNumber === 1 || settingsQuery.isFetching}
                onClick={() => setPageNumber((page) => Math.max(1, page - 1))}
                className="grid size-10 place-items-center rounded-lg border border-black/10 disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm font-semibold text-[var(--color-muted)]">
                Page {pageNumber}
              </span>
              <button
                type="button"
                disabled={settings.length < pageSize || settingsQuery.isFetching}
                onClick={() => setPageNumber((page) => page + 1)}
                className="grid size-10 place-items-center rounded-lg border border-black/10 disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </>
        ) : null}
      </section>

      {editing ? (
        <SettingEditModal
          setting={editing}
          isSaving={updateMutation.isPending}
          error={getErrorText(updateMutation.error, "")}
          onClose={() => setEditing(null)}
          onSave={(setting) => updateMutation.mutate(setting, { onSuccess: () => setEditing(null) })}
        />
      ) : null}

      {toDelete ? (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-2xl">
            <h2 className="text-lg font-bold text-[var(--color-deep-ocean)]">Delete setting</h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Delete <strong>{toDelete.key}</strong>? This action cannot be undone.
            </p>
            {deleteMutation.error ? (
              <p className="mt-3 text-sm text-red-600">{getErrorText(deleteMutation.error, "")}</p>
            ) : null}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setToDelete(null)} className="h-10 rounded-lg border border-black/10 px-4 text-sm font-bold">
                Cancel
              </button>
              <button type="button" disabled={deleteMutation.isPending} onClick={handleDelete} className="flex h-10 items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-bold text-white disabled:opacity-60">
                {deleteMutation.isPending ? <Loader2 className="animate-spin" size={16} /> : <Trash2 size={16} />}
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SettingEditModal({
  setting,
  isSaving,
  error,
  onClose,
  onSave,
}: {
  setting: Setting;
  isSaving: boolean;
  error: string;
  onClose: () => void;
  onSave: (setting: Setting) => void;
}) {
  const [key, setKey] = useState(setting.key);
  const [value, setValue] = useState(setting.value);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!key.trim()) return;
    onSave({ ...setting, key: key.trim(), value });
  }

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-xl bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[var(--color-deep-ocean)]">Edit setting</h2>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-9 place-items-center rounded-lg border border-black/10">
            <X size={17} />
          </button>
        </div>
        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-deep-ocean)]">Key</span>
          <input required value={key} onChange={(event) => setKey(event.target.value)} className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm outline-none focus:border-[var(--color-ocean)]" />
        </label>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-deep-ocean)]">Value</span>
          <textarea required value={value} onChange={(event) => setValue(event.target.value)} className="min-h-28 w-full resize-y rounded-lg border border-black/10 px-3 py-3 text-sm outline-none focus:border-[var(--color-ocean)]" />
        </label>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="h-10 rounded-lg border border-black/10 px-4 text-sm font-bold">Cancel</button>
          <button type="submit" disabled={isSaving} className="flex h-10 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white disabled:opacity-60">
            {isSaving ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />}
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

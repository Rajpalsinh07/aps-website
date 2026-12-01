"use client";

import { useI18n } from "@/i18n/client";

/** Shared explanation shown above every WhatsApp submit button. */
export function FormNote({ id }: { id: string }) {
  const { t } = useI18n();
  const [before, after] = t.form.note.split(t.form.noteSend);
  return (
    <p id={id} className="rounded-lg bg-surface p-3 text-xs leading-relaxed text-slate-text">
      {after === undefined ? (
        t.form.note
      ) : (
        <>
          {before}
          <strong className="text-charcoal">{t.form.noteSend}</strong>
          {after}
        </>
      )}
    </p>
  );
}

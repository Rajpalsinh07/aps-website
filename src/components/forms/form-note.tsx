/** Shared explanation shown above every WhatsApp submit button. */
export function FormNote({ id }: { id: string }) {
  return (
    <p id={id} className="rounded-lg bg-surface p-3 text-xs leading-relaxed text-slate-text">
      This opens WhatsApp with your details pre-filled. You complete the enquiry by pressing
      <strong className="text-charcoal"> Send</strong> in WhatsApp. This website does not store your
      details.
    </p>
  );
}

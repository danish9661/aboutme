"use client";

/**
 * Print → PDF button. Client-only so post pages stay static-prerenderable.
 * The print stylesheet in globals.css strips chrome for a clean PDF.
 * When a `pdfHref` is given (e.g. the technical manual), it downloads that
 * file instead of printing the page.
 */
export default function PrintButton({ pdfHref }: { pdfHref?: string }) {
  if (pdfHref) {
    return (
      <a
        href={pdfHref}
        download
        className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 font-mono text-[13px] text-ink transition-colors hover:border-accent hover:text-accent motion-reduce:transition-none"
      >
        Download PDF
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 font-mono text-[13px] text-ink transition-colors hover:border-accent hover:text-accent motion-reduce:transition-none"
    >
      Print page
    </button>
  );
}

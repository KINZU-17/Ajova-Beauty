export function StickyBookingBar({ branch, countLabel, hasPicks }) {
  return (
    <div className="glass-bookbar fixed inset-x-0 bottom-0 z-40 text-pearl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium" aria-live="polite">
            {countLabel}
          </p>
          <p className="truncate text-[11px] text-pearl/65">
            {branch.name} · {branch.phone.display}
          </p>
        </div>
        <a
          href={hasPicks ? "#book" : "#services"}
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-amethyst px-5 text-sm font-medium text-ink transition-colors hover:bg-amethyst-bright"
        >
          {hasPicks ? "Book visit" : "Choose services"}
        </a>
      </div>
    </div>
  );
}

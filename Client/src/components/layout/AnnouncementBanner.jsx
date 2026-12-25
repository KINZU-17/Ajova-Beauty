import { Sparkles, X } from "lucide-react";

export function AnnouncementBanner({ onClose }) {
  return (
    <div className="bg-amethyst text-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2">
        <p className="flex items-center gap-2 text-xs font-medium sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Grand opening across Syokimau — step inside and discover Ajova.</span>
        </p>
        <button
          type="button"
          className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-medium tracking-widest uppercase hover:bg-ink/10"
          onClick={onClose}
          aria-label="Close announcement"
        >
          <span className="hidden sm:inline">Close</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

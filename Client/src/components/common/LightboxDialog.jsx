import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY } from "../../data/gallery.js";

export function LightboxDialog({ light, onClose, onStep }) {
  const dialogRef = useRef(null);
  const activeItem = light ? GALLERY[light.index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (light && !dialog.open) dialog.showModal();
    if (!light && dialog.open) dialog.close();
  }, [light]);

  useEffect(() => {
    if (!light) return undefined;
    function onKeyDown(event) {
      if (event.key === "ArrowRight") onStep(1);
      else if (event.key === "ArrowLeft") onStep(-1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [light, onStep]);

  return (
    <dialog
      ref={dialogRef}
      className="piece-dialog"
      aria-label={activeItem?.alt || "Full size image"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-pearl">{activeItem?.caption}</p>
          <p className="text-[11px] tracking-[0.14em] text-amethyst-bright uppercase">
            {activeItem?.category}
            {light ? ` · ${light.index + 1} / ${GALLERY.length}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous photo"
            className="glass-pill-dark inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-xs text-pearl hover:border-amethyst/70"
            onClick={() => onStep(-1)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Prev</span>
          </button>
          <button
            type="button"
            aria-label="Next photo"
            className="glass-pill-dark inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-xs text-pearl hover:border-amethyst/70"
            onClick={() => onStep(1)}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="inline-flex min-h-10 items-center gap-1 rounded-full bg-amethyst px-3.5 text-xs font-medium text-ink hover:bg-amethyst-bright"
            onClick={onClose}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Close
          </button>
        </div>
      </div>
      {activeItem ? <img src={activeItem.src} alt={activeItem.alt} /> : null}
    </dialog>
  );
}

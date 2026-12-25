import { Star } from "lucide-react";
import { REVIEWS } from "../../data/content.js";

// Automatically hidden until real verified client reviews are added to src/lib/ajova.js.
export function ReviewsSection() {
  if (!REVIEWS.length) return null;

  return (
    <section id="reviews" className="ambient-light scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">Kind words</p>
        <h2 className="mt-3 font-display text-title">Loved in Syokimau.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure key={`${review.author}-${review.branch}`} className="glass-card-static p-6">
              <div className="flex gap-1 text-amethyst" aria-label={`${review.rating || 5} out of 5 stars`}>
                {Array.from({ length: review.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-ink/85">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-xs font-medium text-ink">
                {review.author}
                {review.branch ? <span className="font-normal text-ink/60"> · {review.branch}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

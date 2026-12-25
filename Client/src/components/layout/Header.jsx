import { Menu, X } from "lucide-react";
import { Navbar } from "./Navbar.jsx";

export function Header({ menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <header className="glass-header sticky top-0 z-30 text-pearl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a
          href="#top"
          className="font-display text-4xl leading-none tracking-wide text-pearl transition-colors hover:text-amethyst-bright"
        >
          Ajova
        </a>

        <Navbar />

        <div className="flex items-center gap-2">
          <a
            href="#book"
            className="inline-flex min-h-10 items-center rounded-full bg-amethyst px-5 text-sm font-medium text-ink transition-colors hover:bg-amethyst-bright"
          >
            Book visit
          </a>
          <button
            type="button"
            className="glass-pill-dark inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm text-pearl md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={onToggleMenu}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {menuOpen ? <Navbar mobile onNavigate={onCloseMenu} /> : null}
    </header>
  );
}

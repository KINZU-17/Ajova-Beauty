const NAV_ITEMS = [
  ["Services", "#services"],
  ["Lookbook", "#lookbook"],
  ["Care", "#care"],
  ["Gallery", "#gallery"],
  ["Find us", "#visit"],
];

export function Navbar({ mobile = false, onNavigate }) {
  if (mobile) {
    return (
      <nav
        id="mobile-nav"
        className="nav-scroll flex gap-5 overflow-x-auto border-t border-pearl/15 px-5 py-3 text-sm md:hidden"
        aria-label="Mobile"
      >
        {NAV_ITEMS.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="shrink-0 py-1.5 text-pearl/90 hover:text-amethyst-bright"
            onClick={onNavigate}
          >
            {label}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <nav className="hidden items-center gap-6 text-sm text-pearl/85 md:flex" aria-label="Primary">
      {NAV_ITEMS.map(([label, href]) => (
        <a key={href} href={href} className="transition-colors hover:text-amethyst-bright">
          {label}
        </a>
      ))}
    </nav>
  );
}

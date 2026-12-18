import { useEffect, useState } from "react";

const links = [
  ["Destinations", "#destinations"],
  ["Experiences", "#experiences"],
  ["Gallery", "#gallery"],
  ["Stories", "#stories"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-ivory/90 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <a href="#home" className={`font-serif text-2xl font-semibold ${solid ? "text-navy" : "text-white"}`}>
          travel <span className="text-gold">with DD</span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`text-sm font-medium tracking-wide transition hover:text-gold ${
                solid ? "text-navy" : "text-white/90"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn-gold hidden !py-2.5 lg:inline-flex">
          Plan My Trip
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className={`lg:hidden ${solid ? "text-navy" : "text-white"}`}
        >
          <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-navy/10 bg-ivory px-6 pb-6 lg:hidden">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-navy/10 py-4 font-medium text-navy"
            >
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-5 w-full">
            Plan My Trip
          </a>
        </div>
      )}
    </header>
  );
}

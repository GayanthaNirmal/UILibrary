import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#/" },
  { label: "About", href: "#/about" },
  { label: "Contact", href: "#/contact" },
  { label: "Donate", href: "#/donate" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-4 z-50 px-4 sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center">
        {/* Logo */}
        <a
          href="#/"
          className="liquid-glass font-michroma flex h-12 items-center justify-center justify-self-start rounded-full px-4 text-lg leading-none text-white sm:px-5 sm:text-2xl"
          aria-label="UILibrary home"
        >
          UILibrary
        </a>

        {/* Links pill — exactly centered, desktop only */}
        <div className="liquid-glass hidden items-center gap-1 justify-self-center rounded-full px-1.5 py-1.5 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-3 py-2 font-body text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center justify-self-end">
          {/* Donate button — desktop only */}
          <a
            href="#/donate"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 font-body text-sm font-medium text-black md:flex"
          >
            Donate
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {/* Hamburger — mobile only */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="liquid-glass relative flex h-12 w-12 items-center justify-center rounded-full text-white md:hidden"
          >
            <Menu
              className={`absolute h-5 w-5 transition-all duration-300 ${
                open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
              aria-hidden="true"
            />
            <X
              className={`absolute h-5 w-5 transition-all duration-300 ${
                open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown — glass panel with staggered links */}
      <div
        className={`mx-auto mt-3 max-w-7xl origin-top md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`liquid-glass rounded-3xl p-2 transition-all duration-500 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-4 scale-95 opacity-0"
          }`}
        >
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-2xl px-4 py-3 font-body text-base font-medium text-white/90 transition-all duration-300 hover:bg-white/5 hover:text-white ${
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#/donate"
            onClick={() => setOpen(false)}
            className={`mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-white px-4 py-3 font-body text-sm font-semibold text-black transition-all duration-300 ${
              open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${100 + links.length * 60}ms` : "0ms" }}
          >
            Donate
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}

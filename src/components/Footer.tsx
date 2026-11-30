import { Github, Heart, Instagram, Linkedin, Twitter } from "lucide-react";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Library",
    links: [
      { label: "Browse Animations", href: "#library" },
      { label: "Latest Drops", href: "#library" },
      { label: "Most Liked", href: "#library" },
      { label: "Categories", href: "#library" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Tutorials", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Support", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Partners", href: "#" },
    ],
  },
];

const socials = [
  { label: "Twitter", href: "#", Icon: Twitter },
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "GitHub", href: "#", Icon: Github },
];

export default function Footer() {
  return (
    <footer className="relative bg-black px-4 pt-16 sm:px-8 lg:px-16">
      {/* Footer card */}
      <div className="relative z-10 mx-auto max-w-7xl rounded-3xl bg-[#0f0f0f] p-8 ring-1 ring-white/10 sm:p-12">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          {/* Brand block */}
          <div className="max-w-sm">
            <a
              href="#"
              className="font-michroma text-xl text-white"
              aria-label="UILibrary home"
            >
              UILibrary
            </a>
            <p className="mt-5 font-body text-sm leading-relaxed text-white/50">
              UILibrary is a free, community-driven collection of hand-crafted
              web animations — copy the code, paste it into your project, and
              ship motion that feels alive.
            </p>

            {/* Socials + Donate */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/60 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <a href="#/donate" className="donate-glow group relative rounded-full p-[1.5px]">
                <span className="flex items-center gap-2 rounded-full bg-[#0f0f0f] px-5 py-2 font-body text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 group-hover:bg-transparent group-hover:text-black">
                  <Heart className="donate-heart h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Donate
                </span>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-body text-sm font-semibold text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-body text-sm text-white/50 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-body text-xs text-white/40">
            © 2026 UILibrary. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["Privacy Policy", "Terms of Service", "Cookies Settings"].map((label) => (
              <a
                key={label}
                href="#"
                className="font-body text-xs text-white/40 underline underline-offset-2 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Ghost wordmark peeking from behind the card */}
      <div aria-hidden="true" className="relative h-24 overflow-hidden sm:h-36">
        <span className="font-primary absolute left-1/2 top-2 -translate-x-1/2 whitespace-nowrap text-[clamp(4rem,15vw,13rem)] leading-none text-white/[0.05]">
          UILibrary
        </span>
      </div>
    </footer>
  );
}

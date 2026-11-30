import { Coffee } from "lucide-react";

// Point this at your real Buy Me a Coffee page when it's ready
const BUY_ME_A_COFFEE_URL = "https://www.buymeacoffee.com/gayantha";

export default function Donate() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black pb-24 pt-28">
      {/* Tagline */}
      <p className="px-4 text-center font-body text-[11px] font-medium uppercase tracking-[0.35em] text-white/60 sm:text-xs">
        Fuel the next free animation
      </p>

      {/* Oversized heading, sized to fit edge-to-edge */}
      <h1
        aria-label="Donate me"
        className="font-primary mt-8 whitespace-nowrap text-center text-[15vw] leading-[1.15] text-primary"
      >
        DONATE&nbsp;ME
      </h1>

      <div className="mx-auto mt-14 max-w-3xl px-4 sm:px-8">
        {/* Main card */}
        <div className="rounded-3xl border border-white/25 p-8 text-center shadow-[0_0_40px_rgba(255,255,255,0.06)] sm:p-12">
          {/* Coffee cup with rising steam */}
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#7cff67]/15 via-transparent to-[#5227FF]/20 ring-1 ring-white/15">
            <Coffee className="h-9 w-9 text-white" aria-hidden="true" />
            <span className="steam" style={{ left: "38%" }} />
            <span className="steam" style={{ left: "50%", animationDelay: "0.6s" }} />
            <span className="steam" style={{ left: "62%", animationDelay: "1.2s" }} />
          </div>

          <p className="font-secondary mt-8 text-xl italic leading-relaxed text-white/80 sm:text-2xl">
            Every animation here is free — and always will be.
          </p>
          <p className="mx-auto mt-5 max-w-md font-body text-sm leading-relaxed text-white/60">
            If these animations saved you time or made your project shine, you
            can buy me a coffee.
          </p>

          {/* Buy me a coffee button */}
          <a
            href={BUY_ME_A_COFFEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="donate-glow group relative mt-9 inline-block rounded-full p-[1.5px]"
          >
            <span className="flex items-center gap-2.5 rounded-full bg-black px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 group-hover:bg-transparent group-hover:text-black">
              <Coffee className="donate-heart h-4 w-4 fill-none" aria-hidden="true" />
              Buy me a coffee
            </span>
          </a>
          <p className="mt-4 font-body text-[11px] text-white/40">
            Secure payment via Buy Me a Coffee — one-time, no account needed.
          </p>
        </div>

      </div>
    </section>
  );
}

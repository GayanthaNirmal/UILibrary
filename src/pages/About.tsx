import { ArrowRight } from "lucide-react";

// Temporary portrait — replace with your own photo when ready
const PORTRAIT =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop";

export default function About() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black pb-24 pt-28">
      {/* Tagline */}
      <p className="px-4 text-center font-body text-[11px] font-medium uppercase tracking-[0.35em] text-white/60 sm:text-xs">
        Hand-coding free web animations for the youthful and care-free
      </p>

      {/* Oversized heading bleeding off both edges */}
      <h1
        aria-label="About me"
        className="font-primary mt-8 whitespace-nowrap text-center text-[16.5vw] leading-[1.15] text-primary"
      >
        ABOUT&nbsp;ME
      </h1>

      {/* Photo + story */}
      <div className="mx-auto mt-14 grid max-w-5xl items-center gap-10 px-6 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
        <div className="relative mx-auto w-full max-w-xs md:max-w-none">
          <img
            src={PORTRAIT}
            alt="Gayantha Nirmal"
            className="aspect-[3/4] w-full -rotate-2 rounded-2xl object-cover ring-1 ring-white/15 transition-transform duration-500 hover:rotate-0"
          />
          <div className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-[#7cff67]/10 via-transparent to-[#5227FF]/15 blur-xl" />
        </div>

        <div className="font-body text-[15px] leading-relaxed text-white/70">
          <p className="text-justify">
            Howdy! I&apos;m{" "}
            <span className="font-semibold text-white">Gayantha Nirmal</span>{" "}
            from Sri Lanka — an undergraduate at the Faculty of Engineering,
            University of Jaffna. Still studying, forever building: I work as a{" "}
            <span className="text-white">fullstack developer</span> and a{" "}
            <span className="text-white">WordPress expert</span>.
          </p>
          <p className="mt-6 text-justify">
            Every animation in this library is coded by my own hands — no
            generators, no copy-farms, just late nights and a text editor. And
            every single one is yours:{" "}
            <span className="text-white">
              free to use, no license needed, no strings attached
            </span>
            . Use them in personal projects, client work, anything.
          </p>
          <p className="mt-6 text-justify">
            Code is magical, code is real, code is yours. And I can&apos;t wait
            to see what you build with it.
          </p>

          <a
            href="#/contact"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-body text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Contact Me
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

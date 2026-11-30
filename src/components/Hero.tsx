import { ArrowRight, Sparkles } from "lucide-react";
import Aurora from "./Aurora";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Aurora background */}
      <div className="absolute inset-x-0 top-0 h-[70vh]">
        <Aurora
          colorStops={["#7cff67", "#B497CF", "#5227FF"]}
          blend={0.5}
          amplitude={1.0}
          speed={1.0}
        />
      </div>
      {/* Fade the aurora into the page */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-8 lg:px-16">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-xs font-medium uppercase tracking-[0.2em] text-white/80">
          <Sparkles className="h-3.5 w-3.5 text-[#7cff67]" aria-hidden="true" />
          Free &amp; open source, forever
        </div>

        <h1 className="font-primary mt-8 text-3xl leading-[1.35] text-primary sm:text-4xl md:text-5xl lg:text-6xl">
          Animations
          <br />
          <span className="bg-gradient-to-r from-[#7cff67] via-[#B497CF] to-[#5227FF] bg-clip-text text-transparent">
            worth stealing.
          </span>
        </h1>

        <p className="font-secondary mt-8 max-w-xl text-lg italic leading-relaxed text-white/70 sm:text-xl">
          A community library of hand-crafted web animations — copy the code,
          paste it into your project, and ship motion that feels alive. No
          paywalls, no sign-ups, no strings.
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href="#library"
            className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 font-body text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Browse animations
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <dl className="mt-12 flex flex-wrap justify-center gap-6 font-body sm:gap-10">
          {[
            ["240+", "Animations"],
            ["100%", "Free to use"],
            ["0", "Sign-ups needed"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="order-2 text-xs uppercase tracking-widest text-white/50">
                {label}
              </dt>
              <dd className="font-secondary text-2xl font-bold text-primary">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

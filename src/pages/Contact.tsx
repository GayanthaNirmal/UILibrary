import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const inputClass =
  "w-full border-b border-white/20 bg-transparent py-2.5 font-body text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#7cff67] focus:outline-none";

const captionClass = "mt-1.5 block font-body text-[11px] text-white/40";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-black pb-24 pt-28">
      {/* Tagline */}
      <p className="px-4 text-center font-body text-[11px] font-medium uppercase tracking-[0.35em] text-white/60 sm:text-xs">
        Let&apos;s contact me together
      </p>

      {/* Oversized heading, sized to fit edge-to-edge */}
      <h1
        aria-label="Contact me"
        className="font-primary mt-8 whitespace-nowrap text-center text-[12.2vw] leading-[1.15] text-primary"
      >
        CONTACT&nbsp;ME
      </h1>

      {/* Info + form, like the reference layout */}
      <div className="mx-auto mt-14 max-w-5xl px-4 sm:px-8">
      <div className="grid gap-12 rounded-3xl border border-white/25 p-6 shadow-[0_0_40px_rgba(255,255,255,0.06)] sm:p-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
        {/* Left: contact info */}
        <div className="font-body text-sm leading-relaxed text-white/60">
          <p className="text-white">Jaffna, Sri Lanka</p>
          <p className="mt-1">Faculty of Engineering,</p>
          <p>University of Jaffna</p>

          <p className="mt-8 text-white">Availability</p>
          <p className="mt-1">Monday – Friday</p>
          <p>Replies within 24 hours</p>

          <a
            href="mailto:hello@uilibrary.dev"
            className="mt-8 inline-block text-white/60 underline underline-offset-4 transition-colors hover:text-white"
          >
            hello@uilibrary.dev
          </a>
        </div>

        {/* Right: form */}
        <form onSubmit={onSubmit} noValidate={false}>
          <p className="font-body text-sm font-semibold text-white">
            Name <span className="text-white/40">(required)</span>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-6">
            <label>
              <input type="text" name="firstName" required className={inputClass} />
              <span className={captionClass}>First Name</span>
            </label>
            <label>
              <input type="text" name="lastName" required className={inputClass} />
              <span className={captionClass}>Last Name</span>
            </label>
          </div>

          <label className="mt-8 block">
            <span className="font-body text-sm font-semibold text-white">
              Email <span className="font-normal text-white/40">(required)</span>
            </span>
            <input type="email" name="email" required className={`${inputClass} mt-3`} />
          </label>

          <label className="mt-8 block">
            <span className="font-body text-sm font-semibold text-white">
              Message <span className="font-normal text-white/40">(required)</span>
            </span>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Type your message here…"
              className={`${inputClass} mt-3 resize-none`}
            />
          </label>

          <label className="mt-6 flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              name="newsletter"
              className="h-4 w-4 cursor-pointer rounded border-white/20 bg-transparent accent-[#7cff67]"
            />
            <span className="font-body text-xs text-white/60">
              Sign up for news and updates
            </span>
          </label>

          {/* Submit / success state */}
          <div className="mt-10 flex justify-center">
            {submitted ? (
              <p className="flex items-center gap-2 rounded-full bg-[#7cff67]/10 px-6 py-3 font-body text-sm font-medium text-[#7cff67] ring-1 ring-[#7cff67]/40">
                <Check className="h-4 w-4" aria-hidden="true" />
                Thanks! I&apos;ll get back to you within 24 hours.
              </p>
            ) : (
              <button
                type="submit"
                className="group flex items-center gap-2 rounded-full bg-white px-8 py-3 font-body text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
              >
                Submit
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </form>
      </div>
      </div>
    </section>
  );
}

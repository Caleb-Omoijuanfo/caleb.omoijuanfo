import { site } from "@/content/site";

export function ContactCta() {
  return (
    <section id="contact" className="scroll-mt-16 py-24">
      <div className="wrap">
        <div className="flex flex-col items-start gap-6 rounded-[28px] bg-ink px-6 py-14 text-ground sm:px-12 sm:py-[72px]">
          <h2 className="max-w-[720px] font-display text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[56px]">
            Have a problem worth solving?
          </h2>
          <p className="max-w-[560px] text-[19px] leading-relaxed text-stone-300">
            Tell me what&apos;s broken or what you want to build. I&apos;m open to
            full-time roles, contract work and collaborations.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-ground px-6 py-4 font-semibold break-all text-ink transition-opacity hover:opacity-90"
            >
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-muted px-6 py-4 font-semibold text-ground transition-colors hover:border-ground"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

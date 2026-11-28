import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CaseCard } from "@/components/case-card";
import { ContactCta } from "@/components/contact-cta";
import { ServiceIcon } from "@/components/service-icon";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/content/projects";
import { experience, notes, process, services, site } from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="wrap pt-20 pb-24 sm:pt-[120px] sm:pb-28">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-muted">
            <span className="size-2 rounded-full bg-green-600" aria-hidden="true" />
            {site.availability}
          </div>
          <p className="eyebrow mt-10 text-[15px] tracking-[0.08em] text-accent">
            {site.role} · {site.yearsExperience} years
          </p>
          <h1 className="mt-4 max-w-[920px] font-display text-[44px] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[76px]">
            {site.headline}
          </h1>
          <p className="mt-7 max-w-[640px] text-lg leading-relaxed text-muted sm:text-xl">
            {site.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-4 font-semibold text-white transition-opacity hover:opacity-90"
            >
              Start a conversation
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link
              href="#work"
              className="inline-flex items-center rounded-full border border-line-strong bg-surface px-6 py-4 font-semibold transition-colors hover:border-ink"
            >
              See selected work
            </Link>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="scroll-mt-16 border-t border-line py-24">
          <div className="wrap">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="section-title">Selected work</h2>
              <p className="max-w-[420px] text-muted">
                Each project starts with a problem, not a tech stack.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              {projects.map((project) => (
                <CaseCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 border-y border-line bg-surface py-24">
          <div className="wrap">
            <h2 className="section-title">What I help with</h2>
            <p className="mt-3 mb-12 max-w-[560px] text-lg text-muted">
              Bring me a problem. I&apos;ll help you figure out what to build, then
              build it properly.
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col gap-3 rounded-2xl border border-line bg-ground p-7"
                >
                  <ServiceIcon name={service.icon} />
                  <h3 className="text-[19px] font-semibold">{service.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24">
          <div className="wrap">
            <h2 className="section-title mb-12">How I work</h2>
            <ol className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] border-t border-line-strong">
              {process.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-2 pt-6 pr-6">
                  <span className="text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[19px] font-semibold">{step.title}</span>
                  <span className="text-[15px] leading-relaxed text-muted">
                    {step.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Notes (shown once there are entries in src/content/site.ts) */}
        {notes.length > 0 && (
          <section id="notes" className="scroll-mt-16 border-t border-line py-24">
            <div className="wrap grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <div>
                <h2 className="section-title">Notes</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Short write-ups on problems I&apos;ve solved and decisions I&apos;ve made.
                </p>
              </div>
              <div className="flex flex-col border-b border-line">
                {notes.map((note) => (
                  <Link
                    key={note.href}
                    href={note.href}
                    className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line py-[22px] hover:text-accent"
                  >
                    <span className="text-[19px] font-semibold">{note.title}</span>
                    <span className="text-sm text-muted">{note.date}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* About */}
        <section id="about" className="scroll-mt-16 border-t border-line bg-surface py-24">
          <div
            className={`wrap grid gap-6 md:gap-12 ${
              site.photo ? "md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" : ""
            }`}
          >
            {site.photo && (
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                width={640}
                height={800}
                className="aspect-[4/5] w-full max-w-80 rounded-[20px] object-cover"
              />
            )}
            <div className="flex max-w-3xl flex-col gap-10">
              <div>
                <h2 className="section-title">About</h2>
                {site.about.map((para) => (
                  <p key={para} className="mt-5 text-lg leading-[1.7] text-ink-soft">
                    {para}
                  </p>
                ))}
              </div>

              {experience.length > 0 && (
                <div>
                  <h3 className="eyebrow mb-2 text-sm tracking-[0.08em] text-muted">
                    Experience
                  </h3>
                  {experience.map((role) => (
                    <div
                      key={`${role.company}-${role.period}`}
                      className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line py-[18px]"
                    >
                      <span className="w-36 text-sm text-muted">{role.period}</span>
                      <span className="flex-[1_1_280px]">
                        <strong className="font-semibold">
                          {role.title} · {role.company}
                        </strong>
                        <br />
                        <span className="text-[15px] text-muted">{role.summary}</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <h3 className="eyebrow mb-4 text-sm tracking-[0.08em] text-muted">
                  Built for
                </h3>
                <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-[22px] font-semibold text-ink-soft">
                  {projects.map((p) => (
                    <li key={p.slug}>{p.client}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}

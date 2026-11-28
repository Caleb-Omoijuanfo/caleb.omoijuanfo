import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} case study | ${site.name}`,
    description: project.caseStudy.intro,
  };
}

const h2 = "mt-14 font-display text-[30px] font-semibold tracking-[-0.02em] text-ink first:mt-0";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const next = cs.next ? getProject(cs.next) : undefined;

  const meta = [
    { label: "My role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Platforms", value: project.platforms },
    { label: "Client", value: project.client },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <>
      <SiteHeader />
      <main>
        {/* Intro */}
        <section className="wrap pt-16 pb-14">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </Link>
          <p className="eyebrow mt-8 text-accent">Case study · {project.category}</p>
          <h1 className="mt-4 max-w-[900px] font-display text-[42px] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-[64px]">
            {cs.headline}
          </h1>
          <p className="mt-6 max-w-[680px] text-lg leading-relaxed text-muted sm:text-xl">
            {cs.intro}
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-[13px] text-muted">{m.label}</dt>
                <dd className="mt-1.5 font-semibold">{m.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {cs.image && (
          <section className="wrap">
            <Image
              src={cs.image}
              alt={`${project.name} product screenshot`}
              width={2240}
              height={1260}
              className="aspect-video w-full rounded-3xl border border-line-strong object-cover"
              priority
            />
          </section>
        )}

        {/* Results */}
        <section className="wrap pt-14 pb-8">
          <div className="flex flex-col gap-5 md:flex-row">
            {cs.results.map((r) => (
              <div key={r.label} className="flex-1 rounded-2xl border border-line bg-surface p-7">
                <p className="font-display text-[44px] font-bold tracking-[-0.03em] text-accent">
                  {r.value}
                </p>
                <p className="mt-2 text-[15px] text-muted">{r.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <article className="narrow pt-14 pb-20 text-lg leading-[1.75] text-ink-2">
          <h2 className={h2}>The problem</h2>
          {cs.problem.map((p) => (
            <p key={p} className="mt-4">
              {p}
            </p>
          ))}

          {cs.constraints && cs.constraints.length > 0 && (
            <>
              <h2 className={h2}>Constraints</h2>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-6">
                {cs.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}

          <h2 className={h2}>What I did</h2>
          <ol className="mt-6 flex flex-col gap-7">
            {cs.decisions.map((d, i) => (
              <li key={d.title} className="flex gap-5">
                <span className="flex size-9 flex-none items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent">
                  {i + 1}
                </span>
                <span>
                  <strong className="font-semibold text-ink">{d.title}</strong>
                  <br />
                  {d.detail}
                </span>
              </li>
            ))}
          </ol>

          <h2 className={h2}>The outcome</h2>
          {cs.outcome.map((p) => (
            <p key={p} className="mt-4">
              {p}
            </p>
          ))}
          <p className="mt-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-4"
            >
              {project.liveLabel} ↗
            </a>
          </p>

          {cs.quote && (
            <figure className="mt-12 rounded-2xl border border-line bg-surface p-8">
              <blockquote className="font-display text-2xl leading-snug font-medium text-ink">
                “{cs.quote.text}”
              </blockquote>
              <figcaption className="mt-4 text-[15px] text-muted">
                {cs.quote.name}, {cs.quote.title}
              </figcaption>
            </figure>
          )}

          <p className="mt-12 border-t border-line pt-5 text-sm text-muted">
            Built with {project.stack.join(", ")}
          </p>
        </article>

        {next && (
          <section className="border-t border-line bg-surface">
            <div className="wrap py-14">
              <Link
                href={`/work/${next.slug}`}
                className="group flex flex-wrap items-center justify-between gap-4"
              >
                <span>
                  <span className="eyebrow block text-muted">Next case study</span>
                  <span className="mt-2 block font-display text-[28px] font-semibold tracking-[-0.025em] group-hover:text-accent sm:text-4xl">
                    {next.caseStudy.headline}
                  </span>
                </span>
                <span className="flex size-14 items-center justify-center rounded-full bg-accent text-white">
                  <ArrowRight size={20} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>
        )}

        <section className="py-20">
          <div className="wrap">
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-ink px-6 py-14 text-ground sm:px-12">
              <h2 className="max-w-[560px] font-display text-[40px] leading-[1.1] font-semibold tracking-[-0.03em]">
                Facing a similar problem?
              </h2>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-ground px-6 py-4 font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Start a conversation
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

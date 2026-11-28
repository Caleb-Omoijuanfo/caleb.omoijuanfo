import Link from "next/link";
import type { Project } from "@/content/projects";

export function CaseCard({ project }: { project: Project }) {
  return (
    <article className="rounded-[20px] border border-line bg-surface p-6 sm:p-10">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-muted">{project.category}</p>
          <h3 className="font-display text-[30px] font-semibold tracking-[-0.02em]">
            {project.name}
          </h3>
          <div className="mt-2 rounded-[14px] bg-subtle p-5">
            <p className="font-display text-[34px] font-bold tracking-[-0.03em] text-accent">
              {project.highlight.value}
            </p>
            <p className="mt-1.5 text-sm text-muted">{project.highlight.label}</p>
          </div>
        </div>

        <dl className="flex flex-col gap-5 text-base leading-relaxed">
          <div>
            <dt className="font-semibold">The problem</dt>
            <dd className="mt-1 text-ink-soft">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold">What I did</dt>
            <dd className="mt-1 text-ink-soft">{project.whatIDid}</dd>
          </div>
          <div>
            <dt className="font-semibold">The outcome</dt>
            <dd className="mt-1 text-ink-soft">{project.outcome}</dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <span className="text-[13px] text-muted">
              Built with {project.stack.join(", ")}
            </span>
            <span className="flex flex-wrap gap-5 text-[15px] font-semibold">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline underline-offset-4 hover:text-ink"
              >
                {project.liveLabel} ↗
              </a>
              <Link href={`/work/${project.slug}`} className="text-accent hover:underline">
                Read case study →
              </Link>
            </span>
          </div>
        </dl>
      </div>
    </article>
  );
}

import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="wrap flex flex-wrap justify-between gap-4 border-t border-line pt-8 pb-12 text-sm text-muted">
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <span className="flex gap-6">
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          LinkedIn
        </a>
        <a href={`mailto:${site.email}`} className="hover:text-ink">
          Email
        </a>
      </span>
    </footer>
  );
}

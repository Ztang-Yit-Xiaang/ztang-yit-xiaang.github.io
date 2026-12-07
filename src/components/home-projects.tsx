"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ProjectTeaser } from "@/components/project-teaser";
import { Poster } from "@/components/projects-portfolio";
import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";

const summaries = [
  "A line-by-line PyTorch translation of OSQP, checked bit for bit against C.",
  "Repairing a trip when conditions change, while keeping commitments visible.",
  "Spending a matrix–vector query budget between approximation and estimation.",
];

// Three tiles on the home page; one at a time opens into the full row with its live preview.
export function HomeProjects({ locale = "en" }: { locale?: Locale }) {
  const projects = getResumeData(locale).projects.slice(0, 3);
  const [open, setOpen] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const zh = locale === "zh-Hant";

  useEffect(() => {
    if (!open) return;
    const row = grid.current?.querySelector<HTMLElement>(`[data-project-card="${open}"]`);
    if (!row) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
    row.querySelector<HTMLElement>(".work-close")?.focus({ preventScroll: true });
  }, [open]);

  function close(slug: string) {
    setOpen(null);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-project-card="${slug}"] .work-poster`)?.focus());
  }

  return <div className="work-gallery home-gallery" ref={grid}>{projects.map((project, i) => {
    const slug = project.link.split("/").at(-1)!;
    const href = localePath(locale, project.link + "/");
    const number = String(i + 1).padStart(2, "0");
    if (open !== slug) return <article className="work-card home-card" key={project.link} data-project-card={slug}>
      <button type="button" className="work-poster" aria-expanded="false" aria-label={t(locale, "Open the interactive preview") + (zh ? "：" : ": ") + project.title} onClick={() => setOpen(slug)}>
        <Poster slug={slug} zh={zh} />
        <span className="work-poster-cue" aria-hidden="true">{t(locale, "Play with it")}</span>
      </button>
      <div className="home-card-top"><span>{number}</span><span>{project.status}</span></div>
      <h3><Link href={href}>{project.title}</Link></h3>
      <p className="work-description">{t(locale, summaries[i])}</p>
      <div className="work-card-links"><Link href={href}>{t(locale, "Read the case study")} ↗</Link><button type="button" onClick={() => setOpen(slug)}>{t(locale, "Open preview")}</button></div>
    </article>;
    return <article className="project-row" key={project.link} data-project-card={slug}>
      <span className="project-no">{number}</span>
      <div className="project-copy"><h3><Link href={href}>{project.title}</Link></h3><p>{t(locale, summaries[i])}</p></div>
      <ProjectTeaser slug={slug} locale={locale} compact />
      <div className="project-meta"><div className="project-status">{project.status}</div><p>{project.evidence}</p><Link className="text-link" href={href}>{t(locale, "Read the case study")}<span aria-hidden="true">↗</span></Link><button type="button" className="work-close" aria-expanded="true" onClick={() => close(slug)}>{t(locale, "Close preview")} <span aria-hidden="true">×</span></button></div>
    </article>;
  })}</div>;
}

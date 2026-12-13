"use client";

import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";


import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { ProjectTeaser } from "@/components/project-teaser";
import catalog from "@/data/project-teasers.json";

// Stills for the projects whose preview is a working lab rather than a drawn illustration.
const stills: Record<string, { src: string; position?: string }> = {
  "wenzhounese-input-method": { src: "/images/ruianese-typing-demo.png", position: "50% 30%" },
  "mathproof-skill": { src: "/images/project-evidence/mathproof/website-preview.png", position: "0 0" },
  "facial-expression-recognition": { src: "/images/project-evidence/fer/vanilla-most-confident-correct-gradcam.png", position: "50% 14%" },
  "magnetic-pose-estimation": { src: "/images/project-evidence/magnet/pose-example-frame120.png", position: "50% 55%" },
};

// The same rotated quadratic the descent lab uses (eigenvalues 1 and 4), drawn as a still.
function DescentStill() {
  return <svg viewBox="0 0 900 480" aria-hidden="true" className="work-still-art">
    <g transform="translate(450 240) rotate(-24)" fill="none" stroke="var(--line)" strokeWidth="2">
      {[1, 2, 3, 4, 5].map(level => <ellipse key={level} rx={level * 72} ry={level * 36} />)}
    </g>
    <path d="M450 28V452M96 240H804" stroke="var(--line)" strokeWidth="1.5" />
    <path d="M196 96C236 150 268 168 316 184S398 216 450 240" fill="none" stroke="var(--red)" strokeWidth="4" strokeLinecap="round" />
    <circle cx="196" cy="96" r="15" fill="none" stroke="var(--red)" strokeWidth="2.5" strokeDasharray="5 5" />
    <circle cx="196" cy="96" r="7" fill="var(--red)" />
    <circle cx="450" cy="240" r="7" fill="var(--sage)" />
  </svg>;
}

export function Poster({ slug, zh }: { slug: string; zh: boolean }) {
  const still = stills[slug];
  if (still) return <Image src={still.src} alt="" width={900} height={480} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectPosition: still.position }} />;
  const entry = catalog.find(item => item.slug === slug);
  const art = entry && (zh ? entry.svgZh : entry.svg);
  if (!art) return <DescentStill />;
  // Decorative here: the card's heading names the project, and the live preview carries the labelled version.
  return <span className="work-poster-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />;
}

export function ProjectsPortfolio({locale="en"}:{locale?:Locale}) {
const resumeData=getResumeData(locale);
  const [category, setCategory] = useState("All work");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const zh = locale === "zh-Hant";
  const categories = ["All work", ...new Set(resumeData.projects.map(p => p.category))];
  const projects = resumeData.projects.filter(project =>
    (category === "All work" || project.category === category) &&
    [project.title, project.description, project.contribution, ...project.skills, ...Object.values(getResumeData("en").projects.find(p=>p.link===project.link)!).filter(v=>typeof v==="string")].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  // Keep the opened project in view: it changes from a tile to a full-width row.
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

  return <section className="work-portfolio" aria-labelledby="work-heading">
    <header className="work-intro"><div><p className="work-eyebrow">{t(locale,"Research & engineering")}</p><h1 id="work-heading">{t(locale,"Questions, built")}<br />{" "}<em>{t(locale,"into systems.")}</em></h1><p className="work-lede">{t(locale,"I work where mathematical ideas meet software: numerical solvers, randomized algorithms, and decision tools people can inspect and use.")}</p><div className="work-intro-links"><a href={resumeData.resumeUrl}>{t(locale,"Download CV ↗")}</a><a href={`mailto:${resumeData.email}`}>{t(locale,"Let’s talk ↗")}</a><Link href={localePath(locale,"/work/optimization-playground/")}>{t(locale,"Optimization playground ↗")}</Link></div></div><aside className="work-note"><span className="work-eyebrow">{t(locale,"From idea to evidence")}</span><p>{t(locale,"Model the problem.")}<br />{t(locale,"Build the implementation.")}<br />{t(locale,"Check what the results support.")}</p><span>{t(locale,"Research & engineering · University of Minnesota")}</span></aside></header>
    <div className="work-tools"><div className="work-filters" aria-label={t(locale,"Filter projects by field")}>{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setOpen(null); }}>{t(locale,item)}</button>)}</div><label className="work-search"><Search size={17} aria-hidden="true" /><span className="sr-only">{t(locale,"Search projects and skills")}</span><input type="search" placeholder={t(locale,"Search projects or skills")} value={query} onChange={e => { setQuery(e.target.value); setOpen(null); }} /></label></div>
    <p className="work-count" aria-live="polite">{projects.length} {t(locale,projects.length === 1 ? "project" : "projects")} {t(locale,"· open a preview to play with it")}</p>
    <div className="work-grid work-gallery" ref={grid}>{projects.map(project => {
      const slug = project.link.split("/").at(-1)!;
      const href = localePath(locale,project.link + "/");
      if (open !== slug) return <article className="work-card" key={project.link} data-project-card={slug}>
        <button type="button" className="work-poster" aria-expanded="false" aria-label={t(locale,"Open the interactive preview") + (zh ? "：" : ": ") + project.title} onClick={() => setOpen(slug)}>
          <Poster slug={slug} zh={zh} />
          <span className="work-poster-cue" aria-hidden="true">{t(locale,"Play with it")}</span>
        </button>
        <div className="work-project-top"><span>{project.category}</span><span className="work-status">{project.status}</span></div>
        <h2><Link href={href}>{project.title}</Link></h2>
        <p className="work-description">{project.description}</p>
        <div className="work-card-links"><Link href={href}>{t(locale,"Read case study ↗")}</Link><button type="button" onClick={() => setOpen(slug)}>{t(locale,"Open preview")}</button></div>
      </article>;
      return <article className="work-project" key={project.link} data-project-card={slug}>
        <div className="work-project-top"><span>{project.category}</span><span className="work-status">{project.status}</span><button type="button" className="work-close" aria-expanded="true" onClick={() => close(slug)}>{t(locale,"Close preview")} <span aria-hidden="true">×</span></button></div>
        <div className="work-project-main"><h2><Link href={href}>{project.title}</Link></h2><p className="work-description">{project.description}</p>
          <ProjectTeaser slug={slug} locale={locale} compact />
          <ul className="work-skills" aria-label={t(locale,"Skills and tools")}>{project.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </div>
        <dl><div><dt>{t(locale,"My contribution")}</dt><dd>{project.contribution}</dd></div><div><dt>{t(locale,"Current evidence & limits")}</dt><dd>{project.evidence}</dd></div></dl>
        <div className="work-project-links"><Link href={href}>{t(locale,"Read case study ↗")}</Link>{project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">{project.repositoryLabel ?? "GitHub repository"} ↗</a> : <span>{project.repositoryLabel}</span>}</div>
      </article>;
    })}</div>
    {projects.length === 0 && <div className="work-empty"><h2>{t(locale,"No matching projects")}</h2><p>{t(locale,"Try a skill such as Python, optimization, or visualization.")}</p><button type="button" onClick={() => { setQuery(""); setCategory("All work"); }}>{t(locale,"Clear search and filters")}</button></div>}
  </section>;
}

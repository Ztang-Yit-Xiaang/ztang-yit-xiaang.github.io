"use client";

import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";
import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, Expand, Mail, Search, SearchX, X } from "lucide-react";
import { ProjectTeaser } from "@/components/project-teaser";
import { StudyDrawing } from "@/components/study-figures";
import { useGalleryState } from "@/components/use-gallery-state";
import catalog from "@/data/project-teasers.json";
import { InkStudy } from "./ink-study";

// Stills for the projects whose preview is a working lab rather than a drawn illustration.
const stills: Record<string, { src: string; position?: string }> = {
  "wenzhounese-input-method": { src: "/images/ruianese-typing-demo.png", position: "50% 30%" },
  "mathproof-skill": { src: "/images/project-evidence/mathproof/website-preview.png", position: "0 0" },
  "facial-expression-recognition": { src: "/images/project-evidence/fer/vanilla-most-confident-correct-gradcam.png", position: "50% 14%" },
  "magnetic-pose-estimation": { src: "/images/project-evidence/magnet/pose-example-frame120.png", position: "50% 55%" },
};

function TracedPath({ d, width }: { d: string; width: number }) {
  return <>
    <path className="poster-path" pathLength="1" d={d} fill="none" />
    <path className="poster-marker" pathLength="1" d={d} fill="none" strokeWidth={width} strokeLinecap="round" />
  </>;
}

// The same rotated quadratic the descent lab uses (eigenvalues 1 and 4), drawn as a still.
function DescentStill() {
  return <svg viewBox="0 0 900 480" aria-hidden="true" className="work-still-art">
    <g transform="translate(450 240) rotate(-24)" fill="var(--sage)" fillOpacity=".045" stroke="var(--sage)" strokeOpacity=".6" strokeWidth="2">
      {[7, 6, 5, 4, 3, 2, 1].map(level => <ellipse key={level} rx={level * 56} ry={level * 28} />)}
    </g>
    <path d="M450 0V480M0 240H900" stroke="var(--sage)" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="6 8" />
    <g stroke="var(--red)" strokeWidth="6" fill="var(--paper)">
      <TracedPath width={30} d="M137 75Q200 203 327 215T450 240" />
      <circle cx="137" cy="75" r="12" />
      <circle cx="327" cy="215" r="9" />
      <circle cx="450" cy="240" r="12" fill="var(--red)" />
    </g>
  </svg>;
}

export function Poster({ slug, zh }: { slug: string; zh: boolean }) {
  if (slug === "collision-gradient-descent") return <StudyDrawing kind="reflection" />;
  if (slug === "agy-subagent") return <StudyDrawing kind="review" />;
  // At thumbnail size the route and trace are clearer without the lab's controls and labels.
  if (slug === "context-aware-travel-itinerary-optimization") return (
    <svg className="route-poster" viewBox="0 0 450 240" aria-hidden="true">
      <path d="M-5 84Q100 94 150 137T265 200T456 138" stroke="var(--sage)" strokeWidth="21" opacity=".2" fill="none" />
      <path d="M126 130Q142 38 204 48T328 102" stroke="var(--sage)" strokeDasharray="5 5" strokeWidth="2" fill="none" />
      <path d="M198 42l12 12m0-12-12 12" stroke="var(--sage)" strokeWidth="3" strokeLinecap="round" />
      <g fill="var(--paper)" stroke="var(--red)" strokeWidth="3">
        <TracedPath width={15} d="M46 184C69 148 97 170 126 130S211 105 227 139 302 158 328 102 350 60 397 55" />
        <circle cx="46" cy="184" r="7" />
        <circle cx="126" cy="130" r="5" />
        <circle cx="227" cy="139" r="5" />
        <circle cx="328" cy="102" r="5" />
        <path d="M397 55Q385 42 385 35a12 12 0 1 1 24 0Q409 42 397 55Z" fill="var(--red)" />
        <circle cx="397" cy="35" r="6" />
      </g>
    </svg>
  );
  if (slug === "matrix-vector-trace-estimation") return (
    <svg viewBox="0 0 450 240" aria-hidden="true">
      <g transform="translate(66 40)">
        <path d="M-5-6h-9v172h9M165-6h9v172h-9" fill="none" stroke="var(--sage)" strokeWidth="2" />
        {Array.from({length: 64}, (_, i) => {
          const row = Math.floor(i / 8), column = i % 8;
          return <rect key={i} x={column * 20 + 2} y={row * 20 + 2} width="16" height="16" rx="2"
            className={row === column ? "trace-cell" : undefined}
            style={row === column ? { "--i": row } as CSSProperties : undefined}
            fill={row === column ? "var(--red)" : "var(--sage)"}
            opacity={row === column ? 1 : .15 + .1 * ((row * column + i) % 6)} />;
        })}
      </g>
      <path d="M264 120h40m-9-8 9 8-9 8" fill="none" stroke="var(--sage)" strokeWidth="2" />
      <text x="324" y="130" fontSize="32" fontFamily="var(--serif)" fill="var(--ink)">tr(<tspan fontStyle="italic">A</tspan>)</text>
      <path d="M324 141q37-5 69-2" fill="none" stroke="var(--red)" strokeWidth="2" />
    </svg>
  );
  const still = stills[slug];
  if (still) return <Image src={still.src} alt="" width={900} height={480} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectPosition: still.position }} />;
  const entry = catalog.find(item => item.slug === slug);
  const art = entry && (zh ? entry.svgZh : entry.svg);
  if (!art) return <DescentStill />;
  // Decorative here: the card's heading names the project, and the live preview carries the labelled version.
  return <span className="work-poster-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />;
}

type Project = ReturnType<typeof getResumeData>["projects"][number];

// Keep the prints in place behind the dialog so returning never changes the grid or scroll position.
export function ProjectGallery({ projects, locale, summaries }: {
  projects: Project[];
  locale: Locale;
  summaries?: string[];
}) {
  const zh = locale === "zh-Hant";
  const Heading = summaries ? "h3" : "h2";
  const [preview, setPreview] = useState<{ project: Project; trigger: HTMLButtonElement; animate: boolean } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = preview?.project;
  const link = project && localePath(locale, project.link + "/");

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel || !preview) return;
    const { trigger, animate } = preview;
    const poster = trigger.closest("article")?.querySelector(".work-poster") ?? trigger;
    const source = poster.getBoundingClientRect();
    trigger.focus({ preventScroll: true });
    const dx = source.left + source.width / 2 - window.innerWidth / 2;
    const dy = source.top + source.height / 2 - window.innerHeight / 2;
    panel.style.setProperty("--from-print", `translate3d(${dx * .28}px, ${dy * .28}px, 0) scale(.84)`);
    if (animate) panel.dataset.animated = "true";
    panel.dataset.expanded = "true";
    panel.showModal();
    panel.scrollTop = 0;
    return () => {
      delete panel.dataset.animated;
      delete panel.dataset.expanded;
      if (panel.open) panel.close();
    };
  }, [preview]);

  async function dismiss(animate: boolean) {
    const panel = dialog.current;
    if (!panel?.open || !panel.dataset.expanded) return;
    if (!animate) delete panel.dataset.animated;
    delete panel.dataset.expanded;
    // Reversing a transition midway starts at the displayed size, even on a quick second click.
    await Promise.allSettled(panel.getAnimations().map(animation => animation.finished));
    if (panel.open && !panel.dataset.expanded) panel.close();
  }

  return <>
    <div className={summaries ? "work-gallery home-gallery" : "work-grid work-gallery"}>
      {projects.map((item, i) => {
        const slug = item.link.split("/").at(-1)!;
        const href = localePath(locale, item.link + "/");
        const open = (event: MouseEvent<HTMLButtonElement>) => setPreview({
          project: item, trigger: event.currentTarget, animate: event.detail > 0,
        });
        return <article className={summaries ? "work-card home-card" : "work-card"} key={item.link}
          data-project-card={slug} data-previewing={project?.link === item.link || undefined}>
          <button type="button" className="work-poster" aria-haspopup="dialog"
            aria-label={t(locale,"Open the interactive preview") + (zh ? "：" : ": ") + item.title} onClick={open}>
            <Poster slug={slug} zh={zh} />
            <span className="print-light" aria-hidden="true" />
            <span className="work-poster-cue" aria-hidden="true"><Expand size={16} />{t(locale,"Open preview")}</span>
          </button>
          <div className={summaries ? "home-card-top" : "work-project-top"}>
            <span>{summaries ? String(i + 1).padStart(2,"0") : item.category}</span><span className="work-status">{item.status}</span>
          </div>
          <Heading><Link href={href}>{item.title}</Link></Heading>
          <p className="work-description">{summaries ? t(locale,summaries[i]) : item.description}</p>
          <div className="work-card-links">
            <button type="button" aria-haspopup="dialog" onClick={open}>
              <Expand size={15} aria-hidden="true" />{t(locale,"Open preview")}
            </button>
            <Link href={href}>{t(locale,"Read case study ↗")}</Link>
          </div>
        </article>;
      })}
    </div>
    <dialog className="project-preview" ref={dialog} aria-labelledby="preview-title"
      onClose={event => { if (!event.currentTarget.open) setPreview(null); }}
      onClick={event => { if (event.target === event.currentTarget) void dismiss(true); }}>
      {project && link && <article className="work-project">
        <div className="work-project-top">
          <span>{project.category}</span><span className="work-status">{project.status}</span>
          <button type="button" className="work-close" onClick={event => void dismiss(event.detail > 0)}>
            {t(locale,"Close preview")} <X size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="work-project-main">
          <h2 id="preview-title"><Link href={link}>{project.title}</Link></h2>
          <p className="work-description">{project.description}</p>
          <ProjectTeaser slug={project.link.split("/").at(-1)!} locale={locale} compact />
        </div>
        <aside className="preview-notes">
          <dl>
            <div><dt>{t(locale,"My contribution")}</dt><dd>{project.contribution}</dd></div>
            <div><dt>{t(locale,"Current evidence & limits")}</dt><dd>{project.evidence}</dd></div>
          </dl>
          <ul className="work-skills" aria-label={t(locale,"Skills and tools")}>
            {project.skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          <div className="work-project-links">
            <Link href={link}>{t(locale,"Read case study ↗")}</Link>
            {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">{project.repositoryLabel ?? "GitHub repository"} ↗</a> : <span>{project.repositoryLabel}</span>}
          </div>
        </aside>
      </article>}
    </dialog>
  </>;
}

export function ProjectsPortfolio({locale="en"}:{locale?:Locale}) {
  const resumeData = getResumeData(locale);
  const [{ category, query }, setFilters] = useGalleryState("atlasWork", { category: "All work", query: "" });
  const search = useRef<HTMLInputElement>(null);
  function resetFilters() {
    setFilters({ category: "All work", query: "" });
    search.current?.focus({ preventScroll: true });
  }
  const categories = ["All work", ...new Set(resumeData.projects.map(p => p.category))];
  const projects = resumeData.projects.filter(project =>
    (category === "All work" || project.category === category) &&
    [project.title, project.description, project.contribution, ...project.skills, ...Object.values(getResumeData("en").projects.find(p=>p.link===project.link)!).filter(v=>typeof v==="string")].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return <section className="work-portfolio" aria-labelledby="work-heading">
    <header className="work-intro">
      <div>
        <p className="kicker red">{t(locale,"Research & engineering")}</p>
        <h1 id="work-heading">{t(locale,"Questions, built")}<br /><em>{t(locale,"into systems.")}</em></h1>
        <p className="work-lede">{t(locale,"I work where mathematical ideas meet software: numerical solvers, randomized algorithms, and decision tools people can inspect and use.")}</p>
        <div className="work-intro-links">
          <a download href={resumeData.resumeUrl}><Download size={16} aria-hidden="true" />{t(locale,"Download full CV")}</a>
          <a href={`mailto:${resumeData.email}`}><Mail size={16} aria-hidden="true" />{t(locale,"Let’s talk ↗")}</a>
        </div>
      </div>
      <Link className="surface-sketch" href={localePath(locale,"/work/optimization-playground/")}>
        <InkStudy shape="descent" />
        <span>{t(locale,"Optimization playground")} <ArrowUpRight size={18} aria-hidden="true" /></span>
      </Link>
    </header>
    <div className="work-tools">
      <div className="work-filters" role="group" aria-label={t(locale,"Filter projects by field")}>
        {categories.map(item => <button type="button" key={item} aria-pressed={category === item}
          onClick={() => setFilters({ category: item })}>{t(locale,item)}</button>)}
      </div>
      <div className="work-search">
        <Search size={17} aria-hidden="true" />
        <input ref={search} type="search" aria-label={t(locale,"Search projects and skills")}
          placeholder={t(locale,"Projects or skills")} value={query} onChange={e => setFilters({ query: e.target.value })} />
        {query && <button type="button" aria-label={t(locale,"Clear search")}
          onClick={() => { setFilters({ query: "" }); search.current?.focus({ preventScroll: true }); }}><X size={16} aria-hidden="true" /></button>}
      </div>
    </div>
    <div className="work-count">
      <span aria-live="polite" aria-atomic="true">
        {projects.length} {t(locale,projects.length === 1 ? "project" : "projects")}
      </span>
      {(query || category !== "All work") && projects.length > 0 &&
        <button type="button" onClick={resetFilters}>{t(locale,"Clear search and filters")} <X size={14} aria-hidden="true" /></button>}
    </div>
    {projects.length ? <ProjectGallery projects={projects} locale={locale} /> :
      <div className="work-empty">
        <SearchX size={28} aria-hidden="true" />
        <h2>{t(locale,"No matching projects")}</h2>
        <p>{t(locale,"Try a skill such as Python, optimization, or visualization.")}</p>
        <button type="button" onClick={resetFilters}>{t(locale,"Clear search and filters")}</button>
      </div>}
  </section>;
}

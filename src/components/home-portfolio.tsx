import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import { MotionPortrait } from "@/components/motion-portrait";
import { AcademicRecord } from "@/components/academic-record";
import { ProjectTeaser } from "@/components/project-teaser";
import { HomeProjects } from "@/components/home-projects";
import { StudyDrawing } from "@/components/study-figures";
import type { PhotographyItem } from "@/data/resume";

function PhotoTeaser({ photo, small = false, locale = "en" }: { photo: PhotographyItem; small?: boolean; locale?: Locale }) {
  return <Link className={`photo-card ${small ? "small" : "large"}`} href={localePath(locale,"/photography/")} aria-label={t(locale,`Open Photography: ${photo.title}`)}>
    <Image src={photo.thumbnail} alt={t(locale,photo.alt ?? photo.description)} width={small ? 800 : 1200} height={small ? 1200 : 800} sizes={small ? "25vw" : "(max-width: 700px) 100vw, 45vw"} style={{ objectPosition: photo.objectPosition ?? "center" }} />
    {photo.overlayLabel && <span className="photo-script">{photo.overlayLabel}</span>}
    <span className="expand" aria-hidden="true">↗</span><span className="photo-caption"><strong>{photo.title}</strong><small>{photo.location}</small></span>
  </Link>;
}

export function HomePortfolio({locale="en"}:{locale?:Locale}) {
  const resumeData = getResumeData(locale);
  const photos = resumeData.photography as PhotographyItem[];
  const prints = ["great-wall-winter", "Lake_Superior-1", "canyon-country", "shandong-pier-light"]
    .map(name => photos.find(photo => photo.thumbnail.endsWith(`/${name}-card.webp`)))
    .filter((photo): photo is PhotographyItem => !!photo);
  return <>
    <section className="unified-opening" aria-labelledby="person-name">
      <div className="world-wrap unified-grid">
        <span className="atlas-map" aria-hidden="true" />
        <div className="unified-person">
          <div className="identity">
            <p className="kicker"><MapPin size={16} aria-hidden="true" />{t(locale,"Minneapolis, MN")}</p>
            <h1 id="person-name" lang="en"><span>Ztang</span>{" "}<span>Yit <em>Xiaang.</em></span></h1>
            <p className="identity-alias">Yixin Chen <span lang="zh-Hant">溫州人陳奕昕</span></p>
          </div>
          <div className="intro">
            <p>{locale === "en" ? "I study data science at the University of Minnesota. I build optimizers, write illustrated math notes and take my camera on the road." : "我在明尼蘇達大學讀資料科學。我寫最佳化演算法，用圖解整理數學筆記，也帶著相機去旅行。"}</p>
            <div className="intro-actions">
              <Link className="primary" href={localePath(locale,"/work/")}>{t(locale,"Explore my work")}<ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link href={localePath(locale,"/notes/")}>{locale === "en" ? "Study notes" : "圖解筆記"}</Link>
              <a href={resumeData.resumeUrl}><FileText size={17} aria-hidden="true" />{t(locale,"Read my CV")}</a>
            </div>
          </div>
        </div>
        <MotionPortrait locale={locale} prints={prints} />
      </div>
      <div className="world-wrap unified-record"><AcademicRecord locale={locale} preview /></div>
    </section>
    <aside className="world-wrap workshop-news" aria-label={locale === "en" ? "Research news" : "研究近況"}>
      <div className="kicker red">
        {locale === "en" ? "News" : "近況"} · <time dateTime="2026-12-12">{t(locale, "Dec 12, 2026")}</time>
      </div>
      <p>{locale === "en" ? "The 2nd MATH4AI Workshop at AAAI-27 accepted my paper “" : "我的論文《"}
        <Link href={localePath(locale, "/portfolio/matrix-vector-trace-estimation/")} lang="en">When Does Checking a Subspace Improve Hutch++ Trace Estimation?</Link>
        {locale === "en" ? "”" : "》獲 AAAI 2027 第二屆 MATH4AI 工作坊錄取。"}
      </p>
    </aside>
    <section id="selected-work" className="world-wrap work" aria-labelledby="work-title">
      <header className="section-head">
        <div><p className="kicker red">{t(locale,"01 / Selected work")}</p><h2 id="work-title">{t(locale,"Questions I’m working on.")}</h2></div>
        <div className="head-side">
          <p className="head-note">{t(locale,"Open a preview to change a step size, reroute a trip, or divide a query budget.")}</p>
          <Link className="text-link" href={localePath(locale,"/work/")}>{t(locale,"Explore all research & projects")}<span className="arrow" aria-hidden="true">↗</span></Link>
        </div>
      </header>
      <HomeProjects locale={locale} />
      <nav className="recent-work" aria-label={locale === "en" ? "More from GitHub" : "更多 GitHub 專案"}>
        <span className="kicker red">{locale === "en" ? "From GitHub" : "近期專案"}</span>
        {resumeData.projects.filter(item => ["/portfolio/collision-gradient-descent", "/portfolio/agy-subagent", "/portfolio/mathproof-skill"].includes(item.link)).map(item =>
          <Link className="text-link" key={item.link} href={localePath(locale, item.link + "/")}>{item.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}
      </nav>
    </section>
    <section className="world-wrap home-play-preview" aria-labelledby="home-play-title">
      <div><h2 id="home-play-title">{t(locale,"A little room to play.")}</h2><Link className="text-link" href={localePath(locale,"/portfolio/particle-obstacle-collision/")}>{locale === "en" ? "Open the interactive playground ↗" : "進入互動粒子遊樂場 ↗"}</Link><p className="experiment">{t(locale,"A small mathematical detour:")}<Link href={localePath(locale,"/work/optimization-playground/")}>{t(locale,"the optimization playground ↗")}</Link></p></div>
      <ProjectTeaser slug="particle-obstacle-collision" locale={locale} compact />
    </section>
    <section id="beyond" className="beyond" aria-labelledby="beyond-title">
      <div className="world-wrap">
        <header className="beyond-head">
          <div>
            <p className="kicker red">{t(locale,"02 / Beyond the equations")}</p>
            <h2 id="beyond-title">{t(locale,"There’s more than one")}<br /><em>{t(locale,"way to see.")}</em></h2>
          </div>
          <p className="head-note">{t(locale,"Photographs, language, and the places that give this portfolio a personal point of view.")}</p>
        </header>
        <div className="beyond-grid"><div><div className="photo-spread"><PhotoTeaser locale={locale} photo={photos.find(p => p.featured)!} /><PhotoTeaser locale={locale} photo={photos.find(p => p.thumbnail.includes("xiwan-sunrise"))!} small /></div><div className="photo-foot"><p>{t(locale,"Places & people / A visual journal")}</p><Link className="text-link" href={localePath(locale,"/photography/")}>{t(locale,"Step into Photography")}<span className="arrow" aria-hidden="true">↗</span></Link></div></div>
          <aside className="culture"><p className="kicker">{t(locale,"A note from my own language")}</p><h3>{t(locale,"Wenzhounese roots.")}<br />{t(locale,"A living language.")}</h3><p>{t(locale,"Language is part of everyday life. My Wenzhounese and Rui’anese input tools bring local expression to the Rime input engine.")}</p><div className="dialect-line"><strong lang="zh-Hant">飯吃爻罷未？</strong><span>{t(locale,"vo chi o baa mei   /   Have you eaten?")}</span></div><Link className="text-link" href={localePath(locale,"/beyond/")}>{t(locale,"Come say it in Wenzhounese")}<span aria-hidden="true">↗</span></Link></aside>
        </div>
      </div>
    </section>
    <section id="notebook" className="world-wrap notebook" aria-label={t(locale,"Notes and contact")}>
      <div><header className="notes-head"><div><p className="kicker red">{t(locale,"03 / From the notebook")}</p><h2>{locale === "en" ? "Math in pictures." : "畫圖學數學。"}</h2></div><Link className="text-link" href={localePath(locale,"/notes/")}>{t(locale,"All notes")}<span aria-hidden="true">↗</span></Link></header>
        {resumeData.blog.filter(post => post.figure === "hutch" || post.figure === "descent" || post.figure === "attention").map(post =>
          <Link className="note-row illustrated-row" href={localePath(locale,post.link + "/")} key={post.slug}>
            {post.figure && <StudyDrawing kind={post.figure} />}
            <h3>{post.title}</h3><span className="arrow" aria-hidden="true">↗</span>
          </Link>)}
      </div>
      <aside className="contact"><p className="kicker red">{t(locale,"Let’s compare notes")}</p><h2>{t(locale,"Curiosity is better")}<br />{" "}<em>{t(locale,"in conversation.")}</em></h2><p>{t(locale,"For research, collaboration, or a conversation about something here.")}</p><a className="text-link" href={`mailto:${resumeData.email}`}>{resumeData.email} <span aria-hidden="true">↗</span></a><p className="cv-line"><Link href={localePath(locale,"/academic/")}>{t(locale,"Academic background")}</Link> · <a href={resumeData.resumeUrl}>{t(locale,"Full CV (PDF) ↗")}</a></p></aside>
    </section>
  </>;
}

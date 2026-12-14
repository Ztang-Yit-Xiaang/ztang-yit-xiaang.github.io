import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { processMarkdown } from "@/lib/markdown";
import { resumeData } from "@/data/resume";
import { getResumeData, languageAlternates, localePath, t, type Locale } from "@/lib/i18n";
import { ProjectAnimation } from "@/components/project-animation";
import { ArticleToc, type TocItem } from "@/components/article-toc";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Poster } from "@/components/projects-portfolio";
import { StudyRail } from "@/components/study-figures";

export type ContentKind = "portfolio" | "blog";
export function articleSlugs(kind: ContentKind) {
  return fs.readdirSync(path.join(process.cwd(),"src/content",kind)).filter(f=>f.endsWith(".md")).map(f=>f.slice(0,-3));
}
async function article(kind: ContentKind, slug: string, locale: Locale) {
  if (!articleSlugs(kind).includes(slug)) notFound();
  const file = path.join(process.cwd(),"src/content",locale === "en" ? "" : "zh",kind,slug+".md");
  return processMarkdown(fs.readFileSync(file,"utf8"));
}
export async function articleMetadata(kind: ContentKind, slug: string, locale: Locale = "en"): Promise<Metadata> {
  if (kind === "portfolio" && slug === "magnetic-sensor-array-visualization") slug = "magnetic-pose-estimation";
  const {frontmatter} = await article(kind,slug,locale);
  const project = getResumeData(locale).projects.find(p=>p.link==="/portfolio/"+slug);
  const title = String(frontmatter.title || project?.title || slug);
  const description = String(frontmatter.description || project?.description || (locale === "en" ? "Research note by Ztang Yit Xiaang (Yixin Chen)." : "陳奕昕的研究與實作筆記。"));
  return {title:title+" | Ztang Yit Xiaang",description,
    alternates:languageAlternates(locale,"/"+kind+"/"+slug+"/"),
    authors:kind==="blog"?[{name:String(frontmatter.author || "Ztang Yit Xiaang")}]:undefined,
    openGraph:{title,description,type:"article",locale:locale==="en"?"en_US":"zh_TW",publishedTime:typeof frontmatter.date==="string"?frontmatter.date:undefined}};
}
export async function ArticlePage({kind,slug:requestedSlug,locale="en"}:{kind:ContentKind;slug:string;locale?:Locale}) {
  const slug = kind === "portfolio" && requestedSlug === "magnetic-sensor-array-visualization" ? "magnetic-pose-estimation" : requestedSlug;
  const {frontmatter,html,content,readingTimeMinutes} = await article(kind,slug,locale);
  const data=getResumeData(locale),project=data.projects.find(p=>p.link==="/portfolio/"+slug);
  const lesson=kind==="blog"?data.blog.find(post=>post.slug===slug):undefined;
  const zh=locale==="zh-Hant";
  const groups: Record<string,string>[] = [
    { transport: zh ? "共同路徑" : "Shared path", diffusion: "DDPM / DDIM", flow: "Flow Matching", vae: "VAE" },
    { attention: "Q, K, V", autoregressive: zh ? "自迴歸" : "Autoregression", "what-i-look-for-in-attention-maps": zh ? "熱圖" : "Heatmaps" },
    { bellman: "Bellman", td: "MC / TD", policy: "GAE / PPO" },
    { sgd: "SGD", adaptive: "AdamW", muon: "Muon", reflection: zh ? "速度反射" : "Reflection", "multi-task-optimizer-reproduction": zh ? "多任務" : "Multi-task" },
    { direction: zh ? "方向" : "Direction", descent: zh ? "步長" : "Step size", newton: "Newton / BFGS", projected: "KKT" },
    { projector: zh ? "投影" : "Projection", leverage: zh ? "槓桿分數" : "Leverage", axes: "PCA / LDA", means: "K-means" },
    { xor: "XOR", chain: zh ? "反向傳播" : "Backpropagation" },
    { parity: zh ? "逆否命題" : "Contraposition", slope: zh ? "反例" : "Counterexamples", "mathproof-skill-proof-auditing": zh ? "量詞" : "Quantifiers" },
    { "summer-randomized-algorithms-research": zh ? "資料流" : "Streaming", "leverage-scores-turboquant-scalable-linear-algebra-experiments": zh ? "誤差指標" : "Error measures" },
    { "translating-osqp-method-into-torch": zh ? "投影" : "Projection", "pygranso-torch-osqp-dense-reference-notes": zh ? "後端" : "Backend", "solver-validation-and-release-readiness": zh ? "驗證" : "Validation" },
    { "from-single-day-routes-to-multi-day-itineraries": zh ? "跨日規劃" : "Overnight stays", "from-weather-aware-to-context-aware-itinerary-repair": zh ? "行程修復" : "Replanning" },
  ];
  const group=lesson && groups.find(labels=>Object.hasOwn(labels,lesson.figure??lesson.slug));
  const chapters=group ? Object.keys(group).flatMap(key=>data.blog.filter(entry=>(entry.figure??entry.slug)===key)) : [];
  if(kind==="portfolio"&&!project)notFound();
  const title=String(frontmatter.title||project?.title||slug),date=String(frontmatter.date||""),tags=(frontmatter.tags as string[])||[];
  let renderedHtml=html.replace(/<h1([^>]*)>/g,"<h2$1>").replaceAll("</h1>","</h2>");
  if(locale==="zh-Hant")renderedHtml=renderedHtml.replace(/href="(\/(?:blog|portfolio|work)\/[^"]*)"/g,(_,href:string)=>'href="'+localePath(locale,href)+'"');
  // Give each section heading an anchor so the contents rail can link to it.
  const toc:TocItem[]=[];
  renderedHtml=renderedHtml.replace(/<h2>([\s\S]*?)<\/h2>/g,(_,inner:string)=>{
    const text=inner.replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").trim();
    const slugged=text.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const id=slugged&&!toc.some(item=>item.id===slugged)?slugged:"section-"+(toc.length+1);
    toc.push({id,text});
    return '<h2 id="'+id+'">'+inner+"</h2>";
  });
  const showToc=toc.length>=3;
  const series=(kind==="portfolio"?data.projects:chapters.length?chapters:data.blog).map(entry=>({link:entry.link,title:entry.title}));
  const position=series.findIndex(entry=>entry.link==="/"+kind+"/"+slug);
  const previous=position>0?series[position-1]:null,next=position>=0&&position<series.length-1?series[position+1]:null;
  const parent=kind==="portfolio"?"/work/":"/notes/",back=kind==="portfolio"?"All research & projects":"All notes";
  const minutes=locale==="en"?readingTimeMinutes:Math.max(1,Math.ceil(content.replace(/\s/g,"").length/500));
  const heading = <header className="article-heading"><div><p className="kicker red">{project?project.category+" / "+t(locale,"Case study"):tags.length?tags.map(x=>t(locale,x)).join(" · "):t(locale,"From the notebook")}</p><h1>{title}</h1>
      {project&&<p>{project.description}</p>}
      {lesson?.figure && <p>{lesson.summary}</p>}
      {group && <nav className="study-chapters" aria-label={zh?"同一主題":"In this series"}>
        {chapters.map(entry=>
          <Link key={entry.slug} href={localePath(locale,entry.link+"/")} aria-current={entry===lesson?"page":undefined} title={entry.title}>
            {group[entry.figure??entry.slug]}
          </Link>)}
      </nav>}
      <div className="article-meta">{date&&<time>{date}</time>}{project?<span>{project.status}</span>:<><span>{locale==="en"?minutes+" min read":"約 "+minutes+" 分鐘閱讀"}</span><span>{String(frontmatter.author||"Ztang Yit Xiaang")}</span></>}</div>
      {lesson?.sources && <section className="study-sources" aria-label={locale==="en"?"Original sources":"原文出處"}>
        {lesson.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
          <span>{source.report ? (locale==="en"?"Research report":"研究報告") : (locale==="en"?"Paper":"論文")} · {source.locator}</span>
          <cite lang="en">{source.title} <span aria-hidden="true">↗</span></cite>
          <small lang="en">{source.authors}</small>
        </a>)}
      </section>}
      </div>
      {project ? <a className="case-print" href="#project-material">
        <div className="work-poster"><Poster slug={slug} zh={locale === "zh-Hant"} /></div>
        <span>{t(locale,"Project materials")}<ArrowDown size={16} aria-hidden="true" /></span>
      </a> : lesson?.figure ? null : <span className="note-stamp" aria-hidden="true" />}
    </header>;
  const parts = lesson?.figure ? renderedHtml.split(/(?=<h2 id=")/) : [];
  const lead = parts.length > toc.length ? parts.shift() : "";
  return <div className={`world-wrap article-page ${kind}-article${lesson?.figure ? " study-article" : ""}`} id="article-start">
    <Link className="article-back" href={localePath(locale,parent)}>← {t(locale,back)}</Link>
    {lesson?.figure && toc.length ? <div className="guided-reader">
      {heading}
      <StudyRail key={slug} steps={toc} kind={lesson.figure} zh={locale === "zh-Hant"}/>
      <article className="technical-article">
        {lead && <div dangerouslySetInnerHTML={{__html:lead}}/>}
        {parts.map((part,i)=><section className="reader-section" key={toc[i].id}>
          <div className="reader-number" aria-hidden="true">0{i+1} / 0{parts.length}</div>
          <div dangerouslySetInnerHTML={{__html:part}}/>
        </section>)}
      </article>
    </div> : heading}
    {project && <section className="case-evidence" aria-label={t(locale,"Contribution, evidence and limitations")}>
      <div><h2>{t(locale,"My contribution")}</h2><p>{project.contribution}</p></div>
      <div><h2>{t(locale,"Current evidence & limits")}</h2><p>{project.evidence}</p></div>
      {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">{project.repositoryLabel??t(locale,"Explore the GitHub repository")} ↗</a> : <span>{project.repositoryLabel}</span>}
      {project.hasRecording && project.repository && <a href={project.repository + "#recorded-project-interactions"} target="_blank" rel="noreferrer">
        {locale === "en" ? "Watch the recorded demo" : "觀看操作錄影"} ↗
      </a>}
    </section>}
    {project && <section id="project-material" aria-label={t(locale,"Project materials")}>
      <ProjectAnimation key={slug} slug={slug} locale={locale} />
    </section>}
    {!lesson?.figure && <div className={"article-body"+(showToc?" has-toc":"")}>
      {showToc&&<ArticleToc items={toc} label={t(locale,"On this page")}/>}
      <article className="technical-article" dangerouslySetInnerHTML={{__html:renderedHtml}}/>
    </div>}
    {(previous||next)&&<nav className="article-pager" aria-label={t(locale,kind==="portfolio"?"More projects":"More notes")}>
      {previous?<Link rel="prev" href={localePath(locale,previous.link+"/")}><span>← {t(locale,"Previous")}</span><strong>{previous.title}</strong></Link>:<span/>}
      {next&&<Link rel="next" className="next" href={localePath(locale,next.link+"/")}><span>{t(locale,"Next")} →</span><strong>{next.title}</strong></Link>}
    </nav>}
    <div className="article-actions"><Link href={localePath(locale,parent)}>← {t(locale,back)}</Link><a href="#article-start"><ArrowUp size={16} aria-hidden="true"/>{t(locale,"Back to top")}</a>{(!project || project.repository) && <a href={project?.repository??resumeData.socials.github} target="_blank" rel="noreferrer">{project?project.repositoryLabel??t(locale,"View repository on GitHub"):t(locale,"Discuss on GitHub")} ↗</a>}</div>
  </div>;
}

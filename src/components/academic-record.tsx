import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { BookOpen, GraduationCap, Orbit } from "lucide-react";

import { RecordDetails } from "@/components/record-details";
import { WenzhouneseTrick } from "@/components/wenzhounese-trick";

const milestones = [
  { year: "2026", text: "My Hutch++ paper was accepted to the 2nd MATH4AI Workshop at AAAI-27." },
  { year: "2026", text: "Summer research assistant work with Prof. Swati Padmanabhan and Prof. Ju Sun at UMN." },
  { year: "2026", text: "Found a supervisor for the itinerary/context-aware planner project with Prof. Seongjin Choi." },
  { year: "2026", text: "Independent study in randomized matrix algorithms." },
  { year: "2025", text: "Teaching assistant (CSCI 2081) at the University of Minnesota." },
];

export function AcademicRecord({ preview = false, locale = "en" }: { preview?: boolean; locale?: Locale }) {
  const resumeData = getResumeData(locale);
  const teaching = preview ? [{ ...resumeData.teaching[0], period: "Fall 2025 – Fall 2026" }] : resumeData.teaching;
  const culture = (
    <aside className="record-culture" aria-labelledby="record-culture-title">
      <div>
        <p className="kicker">{t(locale,"Language and culture")}</p>
        <h2 id="record-culture-title">{preview ? <span lang="zh-Hant">飯吃爻罷未？</span> : resumeData.cultureMark}</h2>
        <p>{t(locale, preview ? "vo chi o baa mei / Have you eaten?" : "Language tools, Wenzhounese culture, and everyday expression.")}</p>
      </div>
      <WenzhouneseTrick locale={locale} />
      {preview && <Link href={localePath(locale,"/beyond/#language-culture")}>{resumeData.cultureMark} ↗</Link>}
    </aside>
  );
  return (
    <div className={preview ? "reference-home-record" : "reference-full-record"}>
      <div className="record-columns">
        <div className="record-sidebar">
          <section aria-labelledby="record-education">
            <h2 className="record-heading" id="record-education">{preview && <GraduationCap aria-hidden="true" />}{t(locale,"Education")}</h2>
            <ol className="record-timeline">{resumeData.education.slice(0, preview ? 1 : undefined).map(entry =>
              <li className="record-entry" key={entry.institution}>
                <div className="record-entry-head"><h3>{entry.institution}</h3><span className="record-date">{t(locale,entry.period)}</span></div>
                <p className="record-degree">{entry.degree}</p><p className="record-location">{entry.location}</p><p className="record-gpa">{entry.gpa}</p>
              </li>)}</ol>
          </section>
          <section className="record-teaching" aria-labelledby="record-teaching">
            <h2 className="record-heading" id="record-teaching">{preview && <BookOpen aria-hidden="true" />}{t(locale,"Teaching")}</h2>
            <div className="teaching-stack">{teaching.map(entry =>
              <article className="record-teaching-card" key={entry.period}>
                <div className="record-entry-head"><h3>{entry.course}</h3><span className="record-date">{t(locale,entry.period)}</span></div>
                <p className="record-role">{entry.role} · {entry.institution}</p><p>{entry.description}</p>
              </article>)}</div>
          </section>
        </div>
        <section className="record-research" id="research" aria-labelledby="record-research">
          <h2 className="record-heading" id="record-research">{preview && <Orbit aria-hidden="true" />}{t(locale,"Research Experience")}</h2>
          <ol className="record-timeline">{resumeData.experience.slice(0, preview ? 3 : undefined).map(entry =>
            <li className="record-entry" key={entry.role + entry.organization}>
              {preview ? <details>
                <summary><h3><span className="record-date">{t(locale,entry.period)}</span>{entry.role}</h3></summary>
                <p className="research-note">{entry.bullets[0]}</p>
              </details> : <div className="record-entry-head"><h3>{entry.role}</h3><span className="record-date">{t(locale,entry.period)}</span></div>}
              <p className="record-organization">{entry.organization}</p>
              {!preview && <RecordDetails bullets={entry.bullets} showLabel={t(locale,"Show details")} hideLabel={t(locale,"Hide details")} />}
            </li>)}</ol>
          {preview && <div className="record-more"><Link className="text-link" href={localePath(locale,"/academic/")}>{t(locale,"Full academic record & CV")}<span aria-hidden="true">↗</span></Link></div>}
        </section>
      </div>
      {!preview && <section className="record-milestones" aria-labelledby="record-milestones">
        <h2 className="record-heading" id="record-milestones">{t(locale,"Highlights & Milestones")}{locale==="en"&&<span lang="zh-Hant">/ 歷程里程碑</span>}</h2>
        <div className="milestone-grid">{milestones.map(item =>
          <article className="milestone-item" key={item.text}><time>{item.year}</time><p>{t(locale,item.text)}</p></article>)}</div>
      </section>}
      {culture}
    </div>
  );
}

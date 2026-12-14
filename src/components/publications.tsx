"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { getResumeData, t, type Locale } from "@/lib/i18n";

export function Publications({locale="en"}:{locale?:Locale}) {
  const resumeData = getResumeData(locale);
  const [copied, setCopied] = useState("");
  const [failed, setFailed] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy(id: string, bibtex: string) {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(id);
      setFailed("");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(""), 2500);
    } catch {
      setCopied("");
      setFailed(id);
      const citation = document.getElementById("publication-" + id)?.querySelector("details");
      if (citation) citation.open = true;
    }
  }
  return <section className="publications" id="publications" aria-labelledby="publications-heading">
    <p className="kicker red">{t(locale,"Technical writing")}</p><h2 id="publications-heading">{t(locale,"Publications & project report")}</h2>
    <p className="section-description">{t(locale,"The venue and document type are listed with each entry.")}</p>
    {resumeData.publications.map(pub => <article className="publication" key={pub.id} id={"publication-" + pub.id}>
      <div className="publication-meta"><span>{pub.venue}</span><span>{pub.year}</span></div>
      <h3>{pub.title}</h3><p>{pub.authors}</p><p>{pub.description}</p>
      <div className="publication-links">
        <button type="button" onClick={() => copy(pub.id, pub.bibtex)} data-copied={copied === pub.id || undefined}>
          {copied === pub.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied === pub.id ? (locale === "en" ? "Copied" : "已複製") : t(locale,"Copy BibTeX")}
        </button>
        {pub.pdf && <a href={pub.pdf} target="_blank" rel="noreferrer">{t(locale,"Read PDF ↗")}</a>}
        {pub.url && <a href={pub.url} target="_blank" rel="noreferrer">{t(locale,"Read paper ↗")}</a>}
      </div>
      <span role="status" className={failed === pub.id ? "copy-error" : "sr-only"}>
        {failed === pub.id ? (locale === "en" ? "Copy unavailable. Select the citation below to copy it manually." : "無法自動複製，請選取下方引文後手動複製。") :
          copied === pub.id && t(locale,"BibTeX copied.")}
      </span>
      <details><summary>{t(locale,"BibTeX")}</summary><pre><code>{pub.bibtex}</code></pre></details>
    </article>)}
  </section>;
}

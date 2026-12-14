"use client";

import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; text: string };

// Contents list for an article; marks the section currently being read.
export function ArticleToc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = items.map(item => document.getElementById(item.id)).filter((node): node is HTMLElement => !!node);
    const entries = list.current?.children;
    const article = headings[0]?.closest("article");
    if (!entries || !article) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = headings.map(node => node.getBoundingClientRect().top);
      const cursor = Math.min(140, innerHeight * .3);
      const current = Math.max(0, tops.filter(top => top <= cursor).length - 1);
      const end = tops[current+1] ?? article.getBoundingClientRect().bottom;
      const part = Math.min(1, Math.max(0, (cursor-tops[current]) / Math.max(1,end-tops[current])));
      const row = entries[current] as HTMLElement;
      list.current?.style.setProperty("--read-to", row.offsetTop + part * row.offsetHeight + "px");
      setActive(headings[current].id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    resize.observe(article);
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [items]);

  return <nav className="article-toc" aria-label={label}>
    <p className="kicker">{label}</p>
    <ol ref={list}>{items.map((item,index) => <li key={item.id}><a href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}><span aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>{item.text}</a></li>)}</ol>
  </nav>;
}

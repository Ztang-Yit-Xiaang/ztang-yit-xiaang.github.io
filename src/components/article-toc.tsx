"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; text: string };

// Contents list for an article; marks the section currently being read.
export function ArticleToc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map(item => document.getElementById(item.id)).filter((node): node is HTMLElement => !!node);
    let frame = 0;
    const update = () => {
      let current = headings[0]?.id;
      for (const heading of headings) if (heading.getBoundingClientRect().top <= 140) current = heading.id;
      setActive(current);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", schedule); };
  }, [items]);

  return <nav className="article-toc" aria-label={label}>
    <p className="kicker">{label}</p>
    <ol>{items.map(item => <li key={item.id}><a href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}>{item.text}</a></li>)}</ol>
  </nav>;
}

"use client";

import { t, type Locale } from "@/lib/i18n";


import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// A small drawing keeps the fritter legible on systems missing the flatbread glyph.
const fritter = <svg width="1em" height="1em" viewBox="0 0 32 32" aria-hidden="true">
  <path d="M2 13Q4 28 16 28T30 13Z" fill="#be6728" stroke="#552d16" strokeWidth="1.6" />
  <ellipse cx="16" cy="13" rx="14" ry="9" fill="#f6b657" stroke="#552d16" strokeWidth="1.6" />
  <ellipse cx="16" cy="13" rx="9" ry="5" fill="#da8233" />
  <path d="m10 12 3-2m5 5 3-2m-7 3 1-1m4-5 1 1" stroke="#ffec9e" strokeWidth="2" strokeLinecap="round" />
</svg>;
const dayFoods = [
  { name: "溫州糯米飯", icon: "🍚" }, { name: "燈盞糕", icon: fritter },
  { name: "江蟹生", icon: "🦀" }, { name: "溫州餛飩", icon: "🍜" }, { name: "豬臟粉", icon: "🍜" },
];
const nightFoods = [
  { name: "油蔥鯧魚", icon: "🐟" }, { name: "桂圓荷包蛋湯", icon: "🍳" },
  { name: "溫州魚餅", icon: "🍥" }, { name: "血蛤", icon: "🐚" },
];
const phrases = [
  ["飯吃爻罷未？ (vo chi o baa mei)", "Have you eaten?", "The most classic, warm daily greeting in Wenzhounese. Literally translates to “Have you eaten rice yet?”"],
  ["你眙 (ni tshi)", "You look (你看)", "Wenzhounese uses “眙” for “look/see”. Note that this is literal and does not mean hello."],
  ["甌越 (au-nyu)", "Ou Yue", "The historical name of the Wenzhou region. Note that the Wenzhounese pronunciation of “越” is “nyu”."],
  ["天不怕地不怕，就怕温州人说温州话", "Fear not heaven, fear not earth, only fear Wenzhou people speaking Wenzhounese.", "A familiar saying about how distinctive Wenzhounese sounds to people from elsewhere in China."],
];
type Particle = { id: number; icon: React.ReactNode; name: string; side: "left" | "right"; top: number; x: number; y: number; rotation: number; delay: number };

export function WenzhouneseTrick({locale="en"}:{locale?:Locale}) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isDay, setIsDay] = useState(true);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);

  function launch() {
    const hour = new Date().getHours();
    const day = hour >= 6 && hour < 18;
    setIsDay(day);
    if (timeout.current) clearTimeout(timeout.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setParticles([]); return; }
    const pool = day ? dayFoods : nightFoods;
    setParticles(Array.from({ length: 10 }, (_, i) => ({
      ...pool[Math.floor(Math.random() * pool.length)], id: Date.now() + i,
      side: i < 5 ? "left" : "right", top: 20 + (i % 5) * 16 + Math.random() * 6,
      x: Math.random(), y: Math.random(), rotation: -18 + Math.random() * 36, delay: Math.random() * .4,
    })));
    timeout.current = setTimeout(() => setParticles([]), 2500);
  }

  const burst = particles.length > 0 && <div className="food-particles" aria-hidden="true">
    {particles.map(p => <div key={p.id} className={`food-particle food-particle-${p.side}`} style={{
      top: `${p.top}%`, [p.side]: 0, animationDelay: `${p.delay}s`,
      "--random-x": p.x, "--random-y": p.y, "--random-rotate": `${p.rotation}deg`,
    } as CSSProperties}><span>{p.icon}</span><small lang="zh-Hant">{p.name}</small></div>)}
  </div>;
  const compact = burst && window.matchMedia("(max-width: 900px)").matches;
  return <>
    <Dialog onOpenChange={open => { if (!open) { setParticles([]); if (timeout.current) clearTimeout(timeout.current); } }}>
      <DialogTrigger render={<button type="button" className="culture-visit" onClick={launch}>{t(locale,"Explore Wenzhounese")}<span aria-hidden="true">✦</span></button>} />
      <DialogContent closeLabel={t(locale,"Close")} className="culture-dialog">
        <DialogHeader>
          <p className="kicker">{t(locale,"Wenzhounese dialect tricks / 溫州話小技巧")}</p>
          <DialogTitle>{t(locale,"甌語小詞典 & 趣事")}</DialogTitle>
        </DialogHeader>
        <div className="culture-dialog-scroll">
          <div className="culture-river" aria-hidden="true">{compact && burst}</div>
          <DialogDescription>{t(locale,"Wenzhounese (温州话/瓯语) is a Southern Wu Chinese language variety, famous for its extreme phonetic diversity and cultural heritage.")}</DialogDescription>
          {phrases.map(([phrase, meaning, note], i) => <details className="dialect-entry" key={phrase} open={i === 0}>
            <summary><span lang="zh-Hant">{t(locale,phrase)}</span><strong>{t(locale,meaning)}</strong></summary>
            <p>{t(locale,note)}</p>
          </details>)}
          <section className="food-table" aria-labelledby="food-table-title">
            <h3 id="food-table-title">{t(locale,isDay ? "Daytime table" : "Evening table")}</h3>
            <p>{t(locale,"Selected using your local time. A little taste of Wenzhou.")}</p>
            <ul>{(isDay ? dayFoods : nightFoods).map(food => <li key={food.name}><span aria-hidden="true">{food.icon}</span> <span lang="zh-Hant">{food.name}</span></li>)}</ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
    {burst && !compact && createPortal(burst, document.body)}
  </>;
}

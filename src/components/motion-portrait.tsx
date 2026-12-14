"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Camera, Pause, Play, RotateCcw } from "lucide-react";
import type { PhotographyItem } from "@/data/resume";
import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";

// One homepage-only controller keeps content server-rendered and reading routes still.
export function MotionPortrait({ prints, locale }: { prints: PhotographyItem[]; locale: Locale }) {
  const portrait = useRef<HTMLElement>(null);
  const replay = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const photo = prints[index - 1];
  const count = prints.length + 1;
  const change = (step: number) => {
    portrait.current?.style.setProperty("--print-direction", String(step));
    setIndex(current => (current + step + count) % count);
  };

  useEffect(() => {
    const root = portrait.current?.closest<HTMLElement>(".world");
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { root.dataset.motion = paused || preference.matches || document.hidden ? "paused" : "running"; };
    sync();
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      delete root.dataset.motion;
    };
  }, [paused]);

  useEffect(() => {
    const figure = portrait.current;
    const root = figure?.closest<HTMLElement>(".world");
    if (!figure || !root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const opening = new Set<Animation>();
    const finish = () => { for (const animation of opening) animation.finish(); };
    const playOpening = () => {
      for (const animation of opening) animation.cancel();
      opening.clear();
      if (preference.matches || root.dataset.motion === "paused") return;
      const easing = getComputedStyle(root).getPropertyValue("--motion-settle").trim();
      const track = (animation: Animation) => {
        opening.add(animation);
        animation.finished.then(() => opening.delete(animation), () => opening.delete(animation));
      };
      root.querySelectorAll("#person-name > span").forEach((line, index) => {
        track(line.animate([
          { opacity: 0.4, transform: "translateY(14px)" },
          { opacity: 1, transform: "none" },
        ], { duration: 600, delay: index * 70, easing, fill: "backwards" }));
      });
      // Compose the opening fan with the current scroll position, including on replay.
      root.querySelectorAll(".underprint").forEach((sheet, i) => {
        const side = i === 0 ? -1 : 1;
        track(sheet.animate([
          { transform: `rotate(${-side * 6}deg) scale(.88)` },
          { transform: `translateX(${side * 9}%) rotate(${side * 9}deg)`, offset: .58 },
          { transform: "none" },
        ], { duration: 970, delay: 65 * i, easing: "cubic-bezier(.3,0,.22,1)", composite: "add", fill: "backwards" }));
      });
      track(figure.animate([
        { opacity: 0.25, transform: "perspective(1100px) rotateY(-27deg) rotateZ(-12deg) scale(.82)" },
        { opacity: 1, transform: getComputedStyle(figure).transform },
      ], { duration: 780, easing, fill: "backwards" }));
    };
    replay.current = playOpening;
    playOpening();
    const onPreference = () => { if (preference.matches) finish(); };
    root.addEventListener("focusin", finish);
    preference.addEventListener("change", onPreference);
    return () => {
      for (const animation of opening) animation.cancel();
      root.removeEventListener("focusin", finish);
      preference.removeEventListener("change", onPreference);
      replay.current = () => {};
    };
  }, []);

  return <div className="print-stack">
    {[-1,1].map(dir=>{
      const preview = prints[(index+dir+count)%count-1];
      return <div className={dir<0?"underprint previous-print":"underprint next-print"} key={dir} aria-hidden="true">
        <Image src={preview?.thumbnail ?? getResumeData(locale).avatar} alt="" fill sizes="(max-width:760px) 86vw, 42vw" draggable={false} />
      </div>;
    })}
    <figure className="motion-portrait" ref={portrait}
    aria-label={t(locale, "Portrait and selected photographs")}
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
      event.preventDefault();
      change(event.key === "ArrowRight" ? 1 : -1);
    }}>
    <div className="portrait-frame"
      onTouchStart={event => {
        const point = event.touches[0];
        touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current.x;
        if (Math.abs(dx) > Math.max(44, Math.abs(point.clientY - touch.current.y))) change(dx < 0 ? 1 : -1);
        touch.current = null;
      }}>
      <div className="portrait-parallax">
        <Image key={index} src={photo?.thumbnail ?? getResumeData(locale).avatar} fill sizes="(max-width:760px) 86vw, 42vw"
          preload={!photo} draggable={false}
          alt={photo ? photo.alt ?? photo.description : t(locale,"Ztang Yit Xiaang holding a camera in front of dunes and sunlit mountains")} />
      </div>
      <span className="print-light" aria-hidden="true" />
      <div className="home-motion-controls">
        <button type="button" disabled={paused} onClick={() => replay.current()} aria-label={t(locale,"Replay opening")} title={t(locale,"Replay opening")}><RotateCcw size={13} aria-hidden="true" /></button>
        <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}
          aria-label={t(locale,paused ? "Play motion" : "Pause motion")} title={t(locale,paused ? "Play motion" : "Pause motion")}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      </div>
    </div>
    <figcaption>
      <Link href={localePath(locale, "/photography/")} title={t(locale, "Go to Photography Journal")}>
        <Camera size={20} strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only">{t(locale, "Go to Photography Journal")} </span>
        <span aria-live="polite" aria-atomic="true">{photo?.title ?? t(locale, "A person with questions. And a camera.")}</span>
      </Link>
      <div className="print-controls">
        <button type="button" aria-label={t(locale,"View previous photograph")} onClick={() => change(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
        <span>{String(index + 1).padStart(2,"0")} / {String(count).padStart(2,"0")}</span>
        <button type="button" aria-label={t(locale,"View next photograph")} onClick={() => change(1)}><ArrowRight size={19} aria-hidden="true" /></button>
      </div>
    </figcaption>
    </figure>
  </div>;
}
